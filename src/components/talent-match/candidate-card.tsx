'use client';

import { CandidateResult } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { User, Mail, Linkedin, GraduationCap, Briefcase, Sparkles, CheckCircle, Info, ChevronRight, MapPin } from 'lucide-react';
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
      "group border shadow-sm hover:shadow-xl transition-all duration-500 rounded-[2rem] overflow-hidden bg-card/50 backdrop-blur-sm",
      isTopMatch && "ring-2 ring-emerald-500/20 border-emerald-500/30"
    )}>
      <CardHeader className="p-0">
        <div className="flex items-stretch">
          <div className={cn(
            "w-20 flex flex-col items-center justify-center text-white font-black text-2xl transition-colors duration-500",
            isTopMatch ? "bg-gradient-to-b from-emerald-400 to-emerald-600" : "bg-gradient-to-b from-muted-foreground/20 to-muted-foreground/40"
          )}>
            <span className="text-xs font-bold uppercase tracking-tighter opacity-70 mb-1">Rank</span>
            #{rank}
          </div>
          <div className="flex-1 p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold tracking-tight">
                  {candidate.parsedData.contactInfo.name}
                </h3>
                {isTopMatch && (
                  <Badge className="bg-emerald-500/10 text-emerald-600 border-none hover:bg-emerald-500/20 h-6 px-3 text-[10px] font-bold tracking-wider">
                    ELITE MATCH
                  </Badge>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground">
                <div className="flex items-center gap-1.5 bg-secondary/50 px-2.5 py-1 rounded-full border">
                  <Mail className="w-3.5 h-3.5 text-primary" /> 
                  <span className="truncate max-w-[150px]">{candidate.parsedData.contactInfo.email}</span>
                </div>
                {candidate.parsedData.contactInfo.linkedin && (
                  <div className="flex items-center gap-1.5 bg-secondary/50 px-2.5 py-1 rounded-full border">
                    <Linkedin className="w-3.5 h-3.5 text-[#0077B5]" />
                    <span>LinkedIn</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 bg-secondary/50 px-2.5 py-1 rounded-full border">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>Remote / Hybrid</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2 w-full lg:w-48">
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Similarity Index</span>
                <span className={cn("text-2xl font-black", getScoreColorClass(candidate.matchScore))}>
                  {candidate.matchScore}<span className="text-sm font-bold opacity-70">%</span>
                </span>
              </div>
              <Progress value={candidate.matchScore} className="h-3 w-full bg-secondary rounded-full overflow-hidden" indicatorClassName={getScoreBgClass(candidate.matchScore)} />
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 pt-4 space-y-8">
        {/* AI INSIGHT */}
        <div className="relative group/insight bg-gradient-to-r from-primary/5 via-primary/[0.02] to-transparent border rounded-3xl p-6 transition-all duration-300 hover:border-primary/30">
          <div className="absolute top-4 right-4 text-primary/10 group-hover/insight:text-primary/20 transition-colors">
            <Sparkles className="w-12 h-12" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Neural Analysis Summary</h4>
          </div>
          <p className="text-sm leading-relaxed font-medium italic text-foreground/80 pr-8">
            &ldquo;{candidate.summary}&rdquo;
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="details" className="border-none">
            <AccordionTrigger className="hover:no-underline py-0 group/trigger">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover/trigger:text-foreground transition-colors">
                Technical Blueprint & Logic
                <ChevronRight className="w-4 h-4 transition-transform group-data-[state=open]/trigger:rotate-90" />
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-8 space-y-10">
              {/* Reasoning */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-accent" />
                  <h5 className="text-sm font-bold uppercase tracking-widest">Match Reasoning</h5>
                </div>
                <div className="bg-secondary/30 rounded-2xl p-5 border text-sm text-muted-foreground leading-relaxed">
                  {candidate.reasoning}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* EXPERIENCE */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <h5 className="text-sm font-bold uppercase tracking-widest">Key Milestones</h5>
                  </div>
                  <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                    {candidate.parsedData.workHistory.slice(0, 3).map((work, idx) => (
                      <div key={idx} className="relative pl-8">
                        <div className="absolute left-0 top-1.5 w-[24px] h-[24px] rounded-full border-4 border-background bg-primary shadow-sm" />
                        <div className="space-y-0.5">
                          <p className="text-sm font-bold">{work.jobTitle}</p>
                          <p className="text-xs font-semibold text-primary">{work.company}</p>
                          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">{work.startDate} — {work.endDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SKILLS & ACADEMICS */}
                <div className="space-y-8">
                  <div className="space-y-5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-accent/10 text-accent">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <h5 className="text-sm font-bold uppercase tracking-widest">Core Competencies</h5>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {candidate.parsedData.skills.slice(0, 12).map((skill, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-accent/5 text-accent border-accent/10 hover:bg-accent/10 px-3 py-1 text-[10px] font-bold tracking-tight rounded-lg">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <h5 className="text-sm font-bold uppercase tracking-widest">Academic Background</h5>
                    </div>
                    <div className="space-y-3">
                      {candidate.parsedData.education.map((edu, idx) => (
                        <div key={idx} className="bg-secondary/30 p-3 rounded-xl border">
                          <p className="text-xs font-bold leading-tight">{edu.degree}</p>
                          <div className="flex justify-between items-center mt-1">
                            <p className="text-[10px] text-muted-foreground font-medium">{edu.institution}</p>
                            <Badge variant="outline" className="text-[8px] h-4 font-black">{edu.graduationYear}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}