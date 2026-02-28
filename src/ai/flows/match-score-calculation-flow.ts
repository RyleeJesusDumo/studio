'use server';
/**
 * @fileOverview This file implements a Genkit flow for semantically calculating a match score between a candidate's resume and a job description.
 * It provides a detailed breakdown of the match.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CalculateMatchScoreInputSchema = z.object({
  resumeContent: z.string().describe('The full text content of the candidate\'s resume.'),
  jobDescription: z.string().describe('The full text content of the job description.'),
});
export type CalculateMatchScoreInput = z.infer<typeof CalculateMatchScoreInputSchema>;

const CalculateMatchScoreOutputSchema = z.object({
  matchScore: z.number().min(0).max(100).describe('Overall match score between 0 and 100.'),
  reasoning: z.string().describe('Brief explanation of the score.'),
  breakdown: z.object({
    technicalSkills: z.number().min(0).max(100).describe('Match score for hard technical skills.'),
    softSkills: z.number().min(0).max(100).describe('Match score for soft skills and cultural alignment.'),
    experience: z.number().min(0).max(100).describe('Match score for years of experience and seniority.'),
  }),
});
export type CalculateMatchScoreOutput = z.infer<typeof CalculateMatchScoreOutputSchema>;

export async function calculateMatchScore(input: CalculateMatchScoreInput): Promise<CalculateMatchScoreOutput> {
  return calculateMatchScoreFlow(input);
}

const calculateMatchScorePrompt = ai.definePrompt({
  name: 'calculateMatchScorePrompt',
  input: { schema: CalculateMatchScoreInputSchema },
  output: { schema: CalculateMatchScoreOutputSchema },
  prompt: `You are an expert HR recruiter specializing in semantic resume matching. 
Analyze the candidate's resume against the job description.

Provide:
1. An overall matchScore (0-100).
2. A brief reasoning highlighting strengths/gaps.
3. A breakdown of scores for technicalSkills, softSkills, and experience level alignment.

Job Description:
{{{jobDescription}}}

Resume Content:
{{{resumeContent}}}`,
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