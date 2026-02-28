import { ParseResumeOutput } from '@/ai/flows/resume-parsing-flow';

export interface CandidateResult {
  id: string;
  filename: string;
  parsedData: ParseResumeOutput;
  matchScore: number;
  reasoning: string;
  summary: string;
  status: 'processing' | 'completed' | 'error';
  error?: string;
}

export interface ProcessingCandidate {
  id: string;
  file: File;
  status: 'queued' | 'processing' | 'completed' | 'error';
}