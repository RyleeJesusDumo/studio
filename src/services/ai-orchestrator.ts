'use server';

import { parseResume, ParseResumeOutput } from '@/ai/flows/resume-parsing-flow';
import { calculateMatchScore } from '@/ai/flows/match-score-calculation-flow';
import { summarizeCandidate } from '@/ai/flows/candidate-summarization-flow';
import { CandidateResult } from '@/lib/types';

/**
 * Service responsible for orchestrating multiple AI flows to process a resume.
 */
export async function processResume(
  base64Data: string,
  filename: string,
  jobDescription: string
): Promise<CandidateResult> {
  try {
    const parsedData = await parseResume({ resumeDataUri: base64Data });
    const resumeText = formatResumeText(parsedData);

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
      id: crypto.randomUUID(),
      filename,
      parsedData,
      matchScore: scoreResult.matchScore,
      reasoning: scoreResult.reasoning,
      summary: summaryResult.summary,
      breakdown: scoreResult.breakdown,
      status: 'completed'
    };
  } catch (error) {
    return {
      id: crypto.randomUUID(),
      filename,
      status: 'error',
      error: error instanceof Error ? error.message : 'AI Processing failed',
      parsedData: {} as any,
      matchScore: 0,
      reasoning: '',
      summary: '',
      breakdown: { technicalSkills: 0, softSkills: 0, experience: 0 }
    };
  }
}

function formatResumeText(data: ParseResumeOutput): string {
  return `
    Name: ${data.contactInfo.name}
    Skills: ${data.skills.join(', ')}
    Work History: ${data.workHistory.map(w => 
      `${w.jobTitle} at ${w.company} (${w.startDate} - ${w.endDate}): ${w.description.join(' ')}`
    ).join('\n')}
    Education: ${data.education.map(e => 
      `${e.degree} from ${e.institution} (${e.graduationYear})`
    ).join('\n')}
  `.trim();
}