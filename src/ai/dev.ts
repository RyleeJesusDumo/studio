import { config } from 'dotenv';
config();

import '@/ai/flows/candidate-summarization-flow.ts';
import '@/ai/flows/match-score-calculation-flow.ts';
import '@/ai/flows/resume-parsing-flow.ts';