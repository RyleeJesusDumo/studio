import { ParseResumeOutput } from '@/ai/flows/resume-parsing-flow';

export type ProcessingStatus = 'idle' | 'processing' | 'completed' | 'error';

export interface CandidateResult {
  id: string;
  filename: string;
  parsedData: ParseResumeOutput;
  matchScore: number;
  reasoning: string;
  summary: string;
  status: 'completed' | 'error';
  error?: string;
}

export interface CandidateProcessingState {
  candidates: CandidateResult[];
  isProcessing: boolean;
}
