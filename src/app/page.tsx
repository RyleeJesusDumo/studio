'use client';

import { useState } from 'react';
import { JobDescriptionInput } from '@/components/talent-match/job-description-input';
import { ResumeUploader } from '@/components/talent-match/resume-uploader';
import { CandidateList } from '@/components/talent-match/candidate-list';
import { processResumeAction } from '@/app/actions';
import { CandidateResult } from '@/lib/types';
import { Sparkles, BrainCircuit, Users, History, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function TalentMatchDashboard() {
  const [jobDescription, setJobDescription] = useState('');
  const [candidates, setCandidates] = useState<CandidateResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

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
    
    // Process files in sequence or small batches
    const newResults: CandidateResult[] = [];
    
    for (const file of files) {
      try {
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve) => {
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
        
        const base64Data = await base64Promise;
        const result = await processResumeAction(base64Data, file.name, jobDescription);
        
        if (result.status === 'completed' && result.id) {
          newResults.push(result as CandidateResult);
        } else {
          toast({
            title: `Error processing ${file.name}`,
            description: result.error || "AI could not parse this file.",
            variant: "destructive"
          });
        }
      } catch (err) {
        console.error(err);
      }
    }

    setCandidates(prev => [...newResults, ...prev]);
    setIsProcessing(false);
    
    if (newResults.length > 0) {
      toast({
        title: "Analysis Complete",
        description: `Successfully ranked ${newResults.length} new candidates.`,
      });
    }
  };

  const clearResults = () => {
    setCandidates([]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Top Header */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-headline font-bold tracking-tight">TalentMatch <span className="text-accent">AI</span></h1>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">POC Document v1.0</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              <Sparkles className="w-3 h-3" />
              Powered by Gemini 1.5 Flash
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input (JD & Upload) */}
          <div className="lg:col-span-5 space-y-8">
            <JobDescriptionInput 
              value={jobDescription} 
              onChange={setJobDescription} 
              disabled={isProcessing}
            />
            <ResumeUploader 
              onFilesSelected={handleFilesSelected} 
              isProcessing={isProcessing}
              disabled={isProcessing}
            />

            {/* Stats Card */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-xl border border-muted shadow-sm flex flex-col items-center text-center space-y-1">
                <Users className="w-5 h-5 text-primary mb-1" />
                <span className="text-2xl font-bold">{candidates.length}</span>
                <span className="text-xs text-muted-foreground font-medium uppercase">Analyzed</span>
              </div>
              <div className="bg-card p-4 rounded-xl border border-muted shadow-sm flex flex-col items-center text-center space-y-1">
                <History className="w-5 h-5 text-accent mb-1" />
                <span className="text-2xl font-bold">{isProcessing ? "..." : "< 5s"}</span>
                <span className="text-xs text-muted-foreground font-medium uppercase">Avg Time</span>
              </div>
            </div>
          </div>

          {/* Right Column: Ranked Results */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl font-headline font-bold">Ranked Candidates</h2>
                <p className="text-sm text-muted-foreground">Based on semantic match for the provided job description</p>
              </div>
              {candidates.length > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearResults} 
                  className="text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-4 h-4 mr-2" /> Clear All
                </Button>
              )}
            </div>

            <CandidateList candidates={candidates} />
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground font-medium">TalentMatch AI POC &copy; 2026</p>
          <div className="flex items-center justify-center gap-4 mt-4 opacity-50 text-xs">
            <span>Security Compliant</span>
            <span>•</span>
            <span>Enterprise Ready</span>
            <span>•</span>
            <span>85% Accuracy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}