'use client';

import { useState } from 'react';
import { CandidateResult } from '@/lib/types';
import { processResumeAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

/**
 * Custom hook to manage the TalentMatch dashboard state and logic.
 * Decouples UI from data fetching and processing implementation.
 */
export function useTalentMatch() {
  const [jobDescription, setJobDescription] = useState('');
  const [candidates, setCandidates] = useState<CandidateResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFilesSelected = async (files: File[]) => {
    if (!jobDescription.trim()) {
      toast({
        title: "Job Description Required",
        description: "Please enter a job description before uploading resumes.",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    const results: CandidateResult[] = [];

    for (const file of files) {
      try {
        const base64Data = await convertFileToBase64(file);
        const result = await processResumeAction(base64Data, file.name, jobDescription);
        
        if (result.status === 'completed') {
          results.push(result);
        } else {
          toast({
            title: `Error processing ${file.name}`,
            description: result.error || "Analysis failed.",
            variant: "destructive"
          });
        }
      } catch (err) {
        toast({
          title: "File Error",
          description: `Could not read ${file.name}`,
          variant: "destructive"
        });
      }
    }

    if (results.length > 0) {
      setCandidates(prev => [...results, ...prev]);
      toast({
        title: "Analysis Complete",
        description: `Successfully ranked ${results.length} new candidates.`,
      });
    }

    setIsProcessing(false);
  };

  const clearResults = () => setCandidates([]);

  return {
    jobDescription,
    setJobDescription,
    candidates,
    isProcessing,
    handleFilesSelected,
    clearResults
  };
}
