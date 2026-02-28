'use client';

import { JobDescriptionInput } from '@/components/talent-match/job-description-input';
import { ResumeUploader } from '@/components/talent-match/resume-uploader';
import { CandidateList } from '@/components/talent-match/candidate-list';
import { StatsSummary } from '@/components/talent-match/stats-summary';
import { useTalentMatch } from '@/hooks/use-talent-match';
import { BrainCircuit, Search, Sparkles, LayoutGrid, CheckCircle2, SlidersHorizontal, BarChart3, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020617] text-foreground selection:bg-primary/20 transition-colors duration-500">
      {/* Immersive Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[30%] left-[60%] w-[20%] h-[20%] bg-orange-400/5 rounded-full blur-[100px]" />
      </div>

      <header className="sticky top-0 z-50 w-full border-b bg-background/60 backdrop-blur-2xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-[1.25rem] bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center shadow-2xl shadow-primary/30 ring-2 ring-white/20 animate-float">
              <BrainCircuit className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
                  TalentMatch <span className="text-primary">AI</span>
                </h1>
                <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black uppercase tracking-widest px-2 h-5">
                  Enterprise v3.0
                </Badge>
              </div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mt-0.5">Neural Recruiting Intelligence</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-10">
            <nav className="flex items-center gap-8">
              <a href="#" className="text-xs font-black uppercase tracking-widest text-foreground hover:text-primary transition-colors">Workspace</a>
              <a href="#" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Neural Assets</a>
              <a href="#" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Compliance</a>
            </nav>
            <div className="h-6 w-[1px] bg-border/50" />
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-secondary border shadow-inner text-[10px] font-black uppercase tracking-widest">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
              Node: Gemini-Flash-002
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Panel: Inputs */}
          <div className="lg:col-span-5 space-y-12">
            <section className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <Database className="w-4 h-4" />
                  </div>
                  <h2 className="text-xs font-black uppercase tracking-[0.25em] text-muted-foreground">Neural Context Setup</h2>
                </div>
                {candidates.length > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={clearResults}
                    className="h-8 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-rose-500 hover:bg-rose-500/5 rounded-xl"
                  >
                    Purge Context
                  </Button>
                )}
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

            <section className="bg-secondary/20 rounded-[2rem] p-8 border border-muted shadow-inner space-y-6">
               <div className="flex items-center gap-2">
                 <SlidersHorizontal className="w-4 h-4 text-primary" />
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Matching Constraints</h3>
               </div>
               <div className="grid grid-cols-1 gap-4">
                 <div className="flex items-center justify-between px-4 py-3 bg-background/50 rounded-2xl border">
                    <span className="text-xs font-bold">Semantic Weighting</span>
                    <Badge variant="secondary" className="text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-600 border-none">Active</Badge>
                 </div>
                 <div className="flex items-center justify-between px-4 py-3 bg-background/50 rounded-2xl border opacity-50">
                    <span className="text-xs font-bold">Deep Experience Filtering</span>
                    <Badge variant="secondary" className="text-[9px] font-black uppercase tracking-widest bg-muted text-muted-foreground border-none">Pro Only</Badge>
                 </div>
               </div>
            </section>
          </div>

          {/* Right Panel: Results & Analytics */}
          <div className="lg:col-span-7 space-y-12">
            <section className="space-y-8">
              <div className="flex items-center justify-between border-b pb-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h2 className="text-4xl font-black tracking-tighter">Intelligence Rankings</h2>
                    {candidates.length > 0 && (
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20 shadow-lg shadow-emerald-500/5 animate-in fade-in zoom-in">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Synchronized
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">Multi-dimensional matching against provided job requirements</p>
                </div>
              </div>

              <Tabs defaultValue="rankings" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1.5 rounded-2xl border h-14 mb-8">
                  <TabsTrigger value="rankings" className="rounded-xl font-black uppercase tracking-widest text-[10px] data-[state=active]:shadow-lg data-[state=active]:bg-background transition-all">
                    <LayoutGrid className="w-4 h-4 mr-2" /> Candidates
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="rounded-xl font-black uppercase tracking-widest text-[10px] data-[state=active]:shadow-lg data-[state=active]:bg-background transition-all">
                    <BarChart3 className="w-4 h-4 mr-2" /> Insights Overview
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="rankings" className="space-y-8 animate-in fade-in duration-500">
                  <CandidateList candidates={candidates} />
                </TabsContent>

                <TabsContent value="analytics" className="space-y-8 animate-in fade-in duration-500">
                  <StatsSummary candidates={candidates} />
                  {candidates.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-32 text-center opacity-40">
                      <BarChart3 className="w-16 h-16 mb-6" />
                      <h3 className="text-xl font-black uppercase tracking-widest">No Analytical Data</h3>
                      <p className="text-xs font-bold mt-2">Upload candidates to generate neural insights</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </section>
          </div>
        </div>
      </main>

      <footer className="mt-24 border-t py-16 bg-white/40 dark:bg-black/40 backdrop-blur-xl">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center border group-hover:scale-110 transition-transform">
              <BrainCircuit className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="space-y-0.5">
              <span className="text-sm font-black tracking-tighter">TalentMatch Platform</span>
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Global Intelligence Core v3.0.4</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-10">
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary">Reliability</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary">Cryptography</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary">Legal</a>
          </div>
          <div className="flex flex-col items-end gap-1">
            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">AI-Next Solutions Inc.</p>
            <p className="text-[9px] text-muted-foreground font-bold opacity-60">Handcrafted for precision hiring &copy; 2026</p>
          </div>
        </div>
      </footer>
    </div>
  );
}