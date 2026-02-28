'use client';

import { JobDescriptionInput } from '@/components/talent-match/job-description-input';
import { ResumeUploader } from '@/components/talent-match/resume-uploader';
import { CandidateList } from '@/components/talent-match/candidate-list';
import { useTalentMatch } from '@/hooks/use-talent-match';
import { Sparkles, BrainCircuit, Users, History, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TalentMatchDashboard() {
  const {
    jobDescription,
    setJobDescription,
    candidates,
    isProcessing,
    handleFilesSelected,
    clearResults
  } = useTalentMatch();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-headline font-bold tracking-tight">TalentMatch <span className="text-accent">AI</span></h1>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">POC Document v1.1</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Sparkles className="w-3 h-3" />
            Powered by Gemini 2.5 Flash
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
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

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-xl border border-muted shadow-sm flex flex-col items-center text-center space-y-1">
                <Users className="w-5 h-5 text-primary mb-1" />
                <span className="text-2xl font-bold">{candidates.length}</span>
                <span className="text-xs text-muted-foreground font-medium uppercase">Analyzed</span>
              </div>
              <div className="bg-card p-4 rounded-xl border border-muted shadow-sm flex flex-col items-center text-center space-y-1">
                <History className="w-5 h-5 text-accent mb-1" />
                <span className="text-2xl font-bold">{isProcessing ? "..." : "< 3s"}</span>
                <span className="text-xs text-muted-foreground font-medium uppercase">Avg Time</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl font-headline font-bold">Ranked Candidates</h2>
                <p className="text-sm text-muted-foreground">Semantic matching powered by custom AI flows</p>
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
          <p className="text-sm text-muted-foreground font-medium">TalentMatch AI SOLID Refactor &copy; 2026</p>
        </div>
      </footer>
    </div>
  );
}
