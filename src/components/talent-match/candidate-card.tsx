'use client';

import { CandidateResult } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { User, Mail, Linkedin, GraduationCap, Briefcase, Sparkles, CheckCircle, Info, ChevronRight, MapPin, Zap, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CandidateCardProps {
  candidate: CandidateResult;
  rank: number;
}

export function CandidateCard({ candidate, rank }: CandidateCardProps) {
  const isTopMatch = candidate.matchScore >= 85;

  const getScoreColorClass = (score: number) => {
    if (score >= 85) return 'text-emerald-500';
    if (score >= 70) return 'text-primary';
    if (score >= 50) return 'text-amber-500';
    return 'text-rose-500';
  };

  const getScoreBgClass = (score: number) => {
    if (score >= 85) return 'bg-emerald-500';
    if (score >= 70) return 'bg-primary';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <Card className={cn(
      "group border-none shadow-sm hover:shadow-2xl transition-all duration-700 rounded-[2.5rem] overflow-hidden bg-card/60 backdrop-blur-xl",
      isTopMatch && "ring-1 ring-emerald-500/30 dark:ring-emerald-500/10 shadow-emerald-500/5"
    )}>
      <CardHeader className="p-0">
        <div className="flex items-stretch">
          <div className={cn(
            "w-24 flex flex-col items-center justify-center text-white font-black text-3xl transition-all duration-500",
            isTopMatch ? "bg-gradient-to-br from-emerald-400 to-emerald-700" : "bg-gradient-to-br from-slate-400 to-slate-600 dark:from-slate-800 dark:to-slate-900"
          )}>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80 mb-2">Rank</span>
            {rank}
          </div>
          <div className="flex-1 p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-3xl font-black tracking-tighter">
                  {candidate.parsedData.contactInfo.name}
                </h3>
                {isTopMatch && (
                  <div className="animate-pulse flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                    <Zap className="w-3 h-3 fill-current" /> High Potential
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-muted-foreground">
                <div className="flex items-center gap-1.5 bg-secondary/80 px-3 py-1.5 rounded-2xl border shadow-sm">
                  <Mail className="w-4 h-4 text-primary" /> 
                  <span className="truncate max-w-[150px]">{candidate.parsedData.contactInfo.email}</span>
                </div>
                {candidate.parsedData.contactInfo.linkedin && (
                  <div className="flex items-center gap-1.5 bg-secondary/80 px-3 py-1.5 rounded-2xl border shadow-sm cursor-pointer hover:bg-secondary transition-colors">
                    <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                    <span>Profile</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 bg-secondary/80 px-3 py-1.5 rounded-2xl border shadow-sm">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>Hybrid / Remote</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-3 w-full lg:w-56">
              <div className="flex items-center justify-between w-full">
                <span className="text-[11px] font-bold uppercase text-muted-foreground tracking-[0.15em]">Neural Score</span>
                <span className={cn("text-3xl font-black tabular-nums", getScoreColorClass(candidate.matchScore))}>
                  {candidate.matchScore}<span className="text-lg font-bold opacity-60 ml-0.5">%</span>
                </span>
              </div>
              <Progress value={candidate.matchScore} className="h-4 w-full bg-secondary/50 rounded-full" indicatorClassName={cn("transition-all duration-1000", getScoreBgClass(candidate.matchScore))} />
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 pt-4 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Summary Section */}
           <div className="lg:col-span-2 space-y-6">
              <div className="relative group/insight bg-gradient-to-br from-primary/5 via-primary/[0.02] to-transparent border border-primary/10 rounded-[2rem] p-8 shadow-inner transition-all duration-500 hover:border-primary/40">
                <div className="absolute top-6 right-6 text-primary/10 group-hover/insight:text-primary/30 transition-all duration-500 rotate-12 group-hover/insight:rotate-0">
                  <Sparkles className="w-16 h-16" />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                    <Brain className="w-4 h-4 text-primary" />
                  </div>
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary">Executive Summary</h4>
                </div>
                <p className="text-base leading-relaxed font-medium text-foreground/90 pr-12">
                  &ldquo;{candidate.summary}&rdquo;
                </p>
              </div>
           </div>

           {/* Granular Breakdown */}
           <div className="bg-secondary/40 rounded-[2rem] p-8 border space-y-6 shadow-inner">
             <div className="flex items-center gap-2">
               <Layers className="w-4 h-4 text-accent" />
               <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Alignment Breakdown</h4>
             </div>
             <div className="space-y-5">
               <div className="space-y-1.5">
                 <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                   <span>Technical Mastery</span>
                   <span>{candidate.breakdown.technicalSkills}%</span>
                 </div>
                 <Progress value={candidate.breakdown.technicalSkills} className="h-1.5 bg-muted" indicatorClassName="bg-primary" />
               </div>
               <div className="space-y-1.5">
                 <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                   <span>Soft Skills</span>
                   <span>{candidate.breakdown.softSkills}%</span>
                 </div>
                 <Progress value={candidate.breakdown.softSkills} className="h-1.5 bg-muted" indicatorClassName="bg-accent" />
               </div>
               <div className="space-y-1.5">
                 <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                   <span>Experience Value</span>
                   <span>{candidate.breakdown.experience}%</span>
                 </div>
                 <Progress value={candidate.breakdown.experience} className="h-1.5 bg-muted" indicatorClassName="bg-orange-500" />
               </div>
             </div>
           </div>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="details" className="border-none">
            <AccordionTrigger className="hover:no-underline py-0 group/trigger">
              <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-muted/40 text-xs font-black uppercase tracking-[0.25em] text-muted-foreground group-hover/trigger:text-foreground transition-all duration-300">
                Deep Intelligence Analysis
                <ChevronRight className="w-4 h-4 transition-transform group-data-[state=open]/trigger:rotate-90" />
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-10 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* EXPERIENCE */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <h5 className="text-sm font-black uppercase tracking-widest">Career Trajectory</h5>
                  </div>
                  <div className="space-y-8 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-primary/40 before:to-transparent">
                    {candidate.parsedData.workHistory.slice(0, 3).map((work, idx) => (
                      <div key={idx} className="relative pl-10 group/item">
                        <div className="absolute left-0 top-1.5 w-[32px] h-[32px] rounded-full border-4 border-background bg-primary shadow-lg group-hover/item:scale-110 transition-transform" />
                        <div className="space-y-1">
                          <p className="text-sm font-black">{work.jobTitle}</p>
                          <p className="text-xs font-bold text-primary">{work.company}</p>
                          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter opacity-70">{work.startDate} — {work.endDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SKILLS & ACADEMICS */}
                <div className="space-y-10">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-accent/10 text-accent border border-accent/20">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <h5 className="text-sm font-black uppercase tracking-widest">Key Competencies</h5>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {candidate.parsedData.skills.slice(0, 15).map((skill, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-accent/5 text-accent border-accent/10 hover:bg-accent/20 px-4 py-1.5 text-[10px] font-black tracking-tight rounded-xl transition-all">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 border border-orange-500/20">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <h5 className="text-sm font-black uppercase tracking-widest">Academic Foundation</h5>
                    </div>
                    <div className="grid gap-4">
                      {candidate.parsedData.education.map((edu, idx) => (
                        <div key={idx} className="bg-secondary/40 p-4 rounded-2xl border border-muted shadow-sm group/edu transition-all">
                          <p className="text-xs font-black leading-tight group-hover/edu:text-primary transition-colors">{edu.degree}</p>
                          <div className="flex justify-between items-center mt-2">
                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">{edu.institution}</p>
                            <Badge variant="outline" className="text-[9px] h-5 font-black px-2 rounded-lg bg-background border-muted-foreground/20">{edu.graduationYear}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Reasoning */}
              <div className="space-y-6 pt-6 border-t border-muted">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-slate-500/10 text-slate-600">
                    <Info className="w-4 h-4" />
                  </div>
                  <h5 className="text-sm font-black uppercase tracking-widest">Neural Matching Reasoning</h5>
                </div>
                <div className="bg-secondary/20 rounded-3xl p-8 border shadow-inner text-sm text-muted-foreground leading-relaxed italic">
                  &ldquo;{candidate.reasoning}&rdquo;
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}

// Re-using Lucide icons consistently
function Brain(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .52 8.105 4 4 0 0 0 8 0 4 4 0 0 0 .52-8.105 4 4 0 0 0-2.52-5.77A3 3 0 1 0 12 5z" />
      <path d="M9 13a4.5 4.5 0 0 0 3-4" />
      <path d="M12 13a4.5 4.5 0 0 1-3-4" />
      <path d="M12 13h1" />
      <path d="M12 13v1" />
      <path d="M9 18h1" />
      <path d="M9 18v1" />
      <path d="M14 13h1" />
      <path d="M14 13v1" />
      <path d="M15 18h1" />
      <path d="M15 18v1" />
    </svg>
  );
}