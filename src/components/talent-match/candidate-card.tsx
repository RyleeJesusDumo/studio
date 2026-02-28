'use client';

import { CandidateResult } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { User, Mail, Linkedin, GraduationCap, Briefcase, Sparkles, CheckCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CandidateCardProps {
  candidate: CandidateResult;
  rank: number;
}

export function CandidateCard({ candidate, rank }: CandidateCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-500';
    if (score >= 70) return 'text-primary';
    if (score >= 50) return 'text-amber-500';
    return 'text-rose-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'bg-emerald-500';
    if (score >= 70) return 'bg-primary';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <Card className="group border-2 hover:border-primary/50 transition-all duration-300 overflow-hidden shadow-sm">
      <CardHeader className="p-0">
        <div className="flex items-stretch">
          <div className={cn(
            "w-16 flex flex-col items-center justify-center text-white font-bold text-xl",
            rank === 1 ? "bg-accent shadow-inner" : "bg-muted text-muted-foreground"
          )}>
            #{rank}
          </div>
          <div className="flex-1 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h3 className="text-xl font-headline font-bold flex items-center gap-2">
                {candidate.parsedData.contactInfo.name}
                {candidate.matchScore >= 85 && (
                  <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600">Top Match</Badge>
                )}
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {candidate.parsedData.contactInfo.email}</span>
                {candidate.parsedData.contactInfo.linkedin && (
                  <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" /> LinkedIn</span>
                )}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 w-full md:w-32">
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Match</span>
                <span className={cn("text-lg font-bold", getScoreColor(candidate.matchScore))}>
                  {candidate.matchScore}%
                </span>
              </div>
              <Progress value={candidate.matchScore} className="h-2 w-full" indicatorClassName={getScoreBg(candidate.matchScore)} />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-2 space-y-6">
        {/* Why this candidate? AI Snippet */}
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 relative overflow-hidden">
          <Sparkles className="absolute -top-1 -right-1 w-12 h-12 text-primary/5 -rotate-12" />
          <h4 className="text-sm font-semibold flex items-center gap-2 mb-2 text-primary">
            <Sparkles className="w-4 h-4" /> AI Analysis
          </h4>
          <p className="text-sm italic leading-relaxed text-foreground/90">
            &ldquo;{candidate.summary}&rdquo;
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="details" className="border-none">
            <AccordionTrigger className="hover:no-underline py-2">
              <span className="text-sm font-medium text-muted-foreground">View Candidate Profile & Reasoning</span>
            </AccordionTrigger>
            <AccordionContent className="pt-4 space-y-6">
              {/* Reasoning */}
              <div className="space-y-3">
                <h5 className="text-sm font-semibold flex items-center gap-2"><Info className="w-4 h-4 text-accent" /> Match Reasoning</h5>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {candidate.reasoning}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Experience */}
                <div className="space-y-3">
                  <h5 className="text-sm font-semibold flex items-center gap-2"><Briefcase className="w-4 h-4 text-primary" /> Work History</h5>
                  <div className="space-y-4">
                    {candidate.parsedData.workHistory.slice(0, 2).map((work, idx) => (
                      <div key={idx} className="border-l-2 border-muted pl-3 py-1">
                        <p className="text-sm font-bold">{work.jobTitle}</p>
                        <p className="text-xs text-muted-foreground">{work.company} • {work.startDate} - {work.endDate}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education & Skills */}
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h5 className="text-sm font-semibold flex items-center gap-2"><GraduationCap className="w-4 h-4 text-primary" /> Education</h5>
                    <div className="space-y-2">
                      {candidate.parsedData.education.map((edu, idx) => (
                        <div key={idx}>
                          <p className="text-xs font-bold">{edu.degree}</p>
                          <p className="text-[10px] text-muted-foreground">{edu.institution} ({edu.graduationYear})</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h5 className="text-sm font-semibold flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Key Skills</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {candidate.parsedData.skills.slice(0, 10).map((skill, idx) => (
                        <Badge key={idx} variant="secondary" className="text-[10px] py-0 px-1.5 font-normal">
                          {skill}
                        </Badge>
                      ))}
                      {candidate.parsedData.skills.length > 10 && (
                        <span className="text-[10px] text-muted-foreground">+{candidate.parsedData.skills.length - 10} more</span>
                      )}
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