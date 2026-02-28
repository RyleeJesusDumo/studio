'use server';
/**
 * @fileOverview A Genkit flow for generating a concise 2-sentence summary for a candidate
 * based on their resume and a job description, highlighting key qualifications and fit.
 *
 * - summarizeCandidate - A function that handles the candidate summarization process.
 * - CandidateSummarizationInput - The input type for the summarizeCandidate function.
 * - CandidateSummarizationOutput - The return type for the summarizeCandidate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CandidateSummarizationInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The extracted text content from the candidate\'s resume.'),
  jobDescription: z.string().describe('The text of the job description.'),
});
export type CandidateSummarizationInput = z.infer<
  typeof CandidateSummarizationInputSchema
>;

const CandidateSummarizationOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise 2-sentence summary for the candidate.'),
});
export type CandidateSummarizationOutput = z.infer<
  typeof CandidateSummarizationOutputSchema
>;

export async function summarizeCandidate(
  input: CandidateSummarizationInput
): Promise<CandidateSummarizationOutput> {
  return candidateSummarizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'candidateSummarizationPrompt',
  input: {schema: CandidateSummarizationInputSchema},
  output: {schema: CandidateSummarizationOutputSchema},
  prompt: `Generate a concise 2-sentence summary for the candidate based on their resume and the provided job description.
Focus on highlighting their key qualifications and why they are a good fit for the role.

Job Description:
{{{jobDescription}}}

Candidate Resume Content:
{{{resumeText}}}`,
});

const candidateSummarizationFlow = ai.defineFlow(
  {
    name: 'candidateSummarizationFlow',
    inputSchema: CandidateSummarizationInputSchema,
    outputSchema: CandidateSummarizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
