'use server';
/**
 * @fileOverview This file implements a Genkit flow for semantically calculating a match score between a candidate's resume and a job description.
 *
 * - calculateMatchScore - A function that handles the match score calculation process.
 * - CalculateMatchScoreInput - The input type for the calculateMatchScore function.
 * - CalculateMatchScoreOutput - The return type for the calculateMatchScore function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CalculateMatchScoreInputSchema = z.object({
  resumeContent: z.string().describe('The full text content of the candidate\'s resume.'),
  jobDescription: z.string().describe('The full text content of the job description.'),
});
export type CalculateMatchScoreInput = z.infer<typeof CalculateMatchScoreInputSchema>;

const CalculateMatchScoreOutputSchema = z.object({
  matchScore: z.number().min(0).max(100).describe('A semantic match score between 0 and 100, indicating how well the resume aligns with the job description.'),
  reasoning: z.string().describe('A brief explanation of the match score, highlighting key strengths and weaknesses.'),
});
export type CalculateMatchScoreOutput = z.infer<typeof CalculateMatchScoreOutputSchema>;

export async function calculateMatchScore(input: CalculateMatchScoreInput): Promise<CalculateMatchScoreOutput> {
  return calculateMatchScoreFlow(input);
}

const calculateMatchScorePrompt = ai.definePrompt({
  name: 'calculateMatchScorePrompt',
  input: { schema: CalculateMatchScoreInputSchema },
  output: { schema: CalculateMatchScoreOutputSchema },
  prompt: `You are an expert HR recruiter and AI assistant specializing in semantic resume matching. Your task is to analyze a candidate's resume against a given job description and provide a match score. The score should reflect how well the candidate's skills, experience, and qualifications align semantically with the requirements of the job description, not just keyword presence. Provide a score between 0 and 100, where 100 is a perfect match. Also, provide a brief reasoning for the score, highlighting key strengths and weaknesses based on the job description.

Job Description:
{{{jobDescription}}}

Resume Content:
{{{resumeContent}}}

Please output the result in JSON format with two fields: 'matchScore' (number, 0-100) and 'reasoning' (string).`,
});

const calculateMatchScoreFlow = ai.defineFlow(
  {
    name: 'calculateMatchScoreFlow',
    inputSchema: CalculateMatchScoreInputSchema,
    outputSchema: CalculateMatchScoreOutputSchema,
  },
  async (input) => {
    const { output } = await calculateMatchScorePrompt(input);
    return output!;
  }
);
