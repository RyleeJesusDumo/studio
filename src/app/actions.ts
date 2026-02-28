'use server';

import { processResume } from '@/services/ai-orchestrator';
import { CandidateResult } from '@/lib/types';

/**
 * Server Action entry point. 
 * Decoupled from implementation details via the processResume service function.
 */
export async function processResumeAction(
  base64Data: string,
  filename: string,
  jobDescription: string
): Promise<CandidateResult> {
  return processResume(base64Data, filename, jobDescription);
}
