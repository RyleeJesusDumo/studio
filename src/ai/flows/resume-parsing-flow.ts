'use server';
/**
 * @fileOverview An AI agent that extracts key information from a PDF resume.
 *
 * - parseResume - A function that handles the resume parsing process.
 * - ParseResumeInput - The input type for the parseResume function.
 * - ParseResumeOutput - The return type for the parseResume function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ParseResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "A PDF resume, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ParseResumeInput = z.infer<typeof ParseResumeInputSchema>;

const ContactInfoSchema = z.object({
  name: z.string().describe("The candidate's full name."),
  email: z.string().email().describe("The candidate's email address."),
  phone: z.string().optional().describe("The candidate's phone number."),
  linkedin: z.string().url().optional().describe("The candidate's LinkedIn profile URL."),
});

const EducationSchema = z.object({
  degree: z.string().describe("The degree obtained (e.g., 'Master of Science in Computer Science')."),
  institution: z.string().describe("The name of the educational institution."),
  graduationYear: z.string().describe("The year of graduation."),
});

const WorkExperienceSchema = z.object({
  jobTitle: z.string().describe("The title of the position held."),
  company: z.string().describe("The name of the company."),
  startDate: z.string().describe("The start date of employment (e.g., 'May 2020')."),
  endDate: z.string().describe("The end date of employment (e.g., 'Present' or 'Aug 2023')."),
  description: z.array(z.string()).describe("A list of bullet points describing responsibilities and achievements."),
});

const ParseResumeOutputSchema = z.object({
  contactInfo: ContactInfoSchema,
  education: z.array(EducationSchema).describe("A list of educational experiences."),
  workHistory: z.array(WorkExperienceSchema).describe("A list of work experiences."),
  skills: z.array(z.string()).describe("A list of key skills mentioned in the resume."),
});
export type ParseResumeOutput = z.infer<typeof ParseResumeOutputSchema>;

export async function parseResume(input: ParseResumeInput): Promise<ParseResumeOutput> {
  return resumeParsingFlow(input);
}

const resumeParsingPrompt = ai.definePrompt({
  name: 'resumeParsingPrompt',
  input: { schema: ParseResumeInputSchema },
  output: { schema: ParseResumeOutputSchema },
  prompt: `You are an expert HR assistant trained to extract structured information from resumes.\nCarefully analyze the provided resume and extract the following details:\n- Contact Information (Name, Email, Phone, LinkedIn URL)\n- Education (Degree, Institution, Graduation Year)\n- Work History (Job Title, Company, Start Date, End Date, Description as a list of bullet points)\n- Skills (A list of key skills)\n\nFormat the output strictly as a JSON object matching the provided schema. If a field is not found, omit it for optional fields, or provide an empty string/array for required fields where appropriate, but strive to find all information.\n\nResume: {{media url=resumeDataUri}}`,
});

const resumeParsingFlow = ai.defineFlow(
  {
    name: 'resumeParsingFlow',
    inputSchema: ParseResumeInputSchema,
    outputSchema: ParseResumeOutputSchema,
  },
  async (input) => {
    const { output } = await resumeParsingPrompt(input);
    if (!output) {
      throw new Error('Failed to parse resume: No output from AI model.');
    }
    return output;
  }
);
