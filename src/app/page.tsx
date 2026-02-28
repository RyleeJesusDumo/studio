'use client';

import { JobDescriptionInput } from '@/components/talent-match/job-description-input';
import { ResumeUploader } from '@/components/talent-match/resume-uploader';
import { CandidateList } from '@/components/talent-match/candidate-list';
import { useTalentMatch } from '@/hooks/use-talent-match';
import { Sparkles, BrainCircuit, Users, Zap, LayoutGrid, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020617] text-foreground selection:bg-primary/20">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <header className="sticky top-0 z-50 w-full border-b bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center shadow-lg shadow-primary/20 ring-1 ring-white/20">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                  TalentMatch <span className="text-primary">AI</span>
                </h1>
                <Badge variant="secondary" className="text-[10px] h-4 px-1.5 font-bold uppercase tracking-wider bg-primary/10 text-primary border-none">
                  v2.0
                </Badge>
              </div>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.2em]">Enterprise Recruitment Portal</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Dashboard</a>
              <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Analytics</a>
              <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Support</a>
            </nav>
            <div className="h-4 w-[1px] bg-border" />
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-secondary border text-xs font-semibold">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              AI Core Active
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Panel: Inputs */}
          <div className="lg:col-span-5 space-y-10">
            <section className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <LayoutGrid className="w-5 h-5 text-primary" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Campaign Setup</h2>
              </div>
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
            </section>

            <section className="grid grid-cols-2 gap-5">
              <div className="group bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                    <Users className="w-5 h-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px] font-bold border-primary/20 text-primary uppercase">Total</Badge>
                </div>
                <div className="space-y-1">
                  <span className="text-3xl font-bold block leading-none">{candidates.length}</span>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Profiles Parsed</span>
                </div>
              </div>
              <div className="group bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-2xl bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                    <Zap className="w-5 h-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px] font-bold border-accent/20 text-accent uppercase">Speed</Badge>
                </div>
                <div className="space-y-1">
                  <span className="text-3xl font-bold block leading-none">{isProcessing ? "---" : "Ultra"}</span>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Latency Band</span>
                </div>
              </div>
            </section>
          </div>

          {/* Right Panel: Results */}
          <div className="lg:col-span-7">
            <div className="sticky top-[104px] space-y-8">
              <div className="flex items-center justify-between pb-2 border-b">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold tracking-tight">Intelligence Rankings</h2>
                    {candidates.length > 0 && (
                      <Badge className="bg-emerald-500/10 text-emerald-600 border-none hover:bg-emerald-500/20 px-2 py-0 h-5 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> LIVE
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">Neural matching based on provided job criteria</p>
                </div>
                {candidates.length > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={clearResults} 
                    className="text-muted-foreground hover:bg-destructive/5 hover:text-destructive rounded-xl transition-all"
                  >
                    Reset Results
                  </Button>
                )}
              </div>

              <div className="min-h-[600px]">
                <CandidateList candidates={candidates} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t py-12 bg-white/50 dark:bg-black/20 backdrop-blur-md">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 opacity-60">
            <BrainCircuit className="w-5 h-5" />
            <span className="text-sm font-semibold tracking-tight">TalentMatch Platform v2.0.4</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="text-xs font-medium text-muted-foreground hover:text-primary">System Status</a>
            <a href="#" className="text-xs font-medium text-muted-foreground hover:text-primary">Security</a>
            <a href="#" className="text-xs font-medium text-muted-foreground hover:text-primary">Privacy</a>
          </div>
          <p className="text-xs text-muted-foreground font-medium">&copy; 2026 AI-Next Solutions Inc.</p>
        </div>
      </footer>
    </div>
  );
}