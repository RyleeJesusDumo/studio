'use server';

import { parseResume } from '@/ai/flows/resume-parsing-flow';
import { calculateMatchScore } from '@/ai/flows/match-score-calculation-flow';
import { summarizeCandidate } from '@/ai/flows/candidate-summarization-flow';
import { CandidateResult } from '@/lib/types';

export async function processResumeAction(
  base64Data: string,
  filename: string,
  jobDescription: string
): Promise<Partial<CandidateResult>> {
  try {
    // 1. Parse Resume
    const parsedData = await parseResume({ resumeDataUri: base64Data });

    // Construct a comprehensive text representation of the resume for other flows
    const resumeText = `
      Name: ${parsedData.contactInfo.name}
      Skills: ${parsedData.skills.join(', ')}
      Work History: ${parsedData.workHistory.map(w => 
        `${w.jobTitle} at ${w.company} (${w.startDate} - ${w.endDate}): ${w.description.join(' ')}`
      ).join('\n')}
      Education: ${parsedData.education.map(e => 
        `${e.degree} from ${e.institution} (${e.graduationYear})`
      ).join('\n')}
    `.trim();

    // 2. Run Score Calculation and Summarization in parallel
    const [scoreResult, summaryResult] = await Promise.all([
      calculateMatchScore({
        resumeContent: resumeText,
        jobDescription: jobDescription,
      }),
      summarizeCandidate({
        resumeText: resumeText,
        jobDescription: jobDescription,
      }),
    ]);

    return {
      id: Math.random().toString(36).substr(2, 9),
      filename,
      parsedData,
      matchScore: scoreResult.matchScore,
      reasoning: scoreResult.reasoning,
      summary: summaryResult.summary,
      status: 'completed'
    };
  } catch (error) {
    console.error('Error processing resume:', error);
    return {
      filename,
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown processing error'
    };
  }
}