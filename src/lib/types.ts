import { ParseResumeOutput } from '@/ai/flows/resume-parsing-flow';

export type ProcessingStatus = 'idle' | 'processing' | 'completed' | 'error';

export interface MatchBreakdown {
  technicalSkills: number;
  softSkills: number;
  experience: number;
}

export interface CandidateResult {
  id: string;
  filename: string;
  parsedData: ParseResumeOutput;
  matchScore: number;
  reasoning: string;
  summary: string;
  breakdown: MatchBreakdown;
  status: 'completed' | 'error';
  error?: string;
}

export interface CandidateProcessingState {
  candidates: CandidateResult[];
  isProcessing: boolean;
}