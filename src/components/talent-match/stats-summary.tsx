'use client';

import { CandidateResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Brain, TrendingUp, Users, Target } from 'lucide-react';

interface StatsSummaryProps {
  candidates: CandidateResult[];
}

export function StatsSummary({ candidates }: StatsSummaryProps) {
  if (candidates.length === 0) return null;

  const avgScore = Math.round(candidates.reduce((acc, c) => acc + c.matchScore, 0) / candidates.length);
  const eliteCount = candidates.filter(c => c.matchScore >= 85).length;
  
  const chartData = [
    { range: '0-40', count: candidates.filter(c => c.matchScore < 40).length },
    { range: '40-60', count: candidates.filter(c => c.matchScore >= 40 && c.matchScore < 60).length },
    { range: '60-80', count: candidates.filter(c => c.matchScore >= 60 && c.matchScore < 80).length },
    { range: '80-100', count: candidates.filter(c => c.matchScore >= 80).length },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="glass-card overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Pool Quality
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black">{avgScore}%</span>
            <span className="text-xs font-bold text-muted-foreground">Avg. Match</span>
          </div>
          <div className="h-[100px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 3 ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground)/0.2)'} />
                  ))}
                </Bar>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  cursor={{ fill: 'transparent' }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Brain className="w-4 h-4 text-accent" /> Intelligence Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-2xl font-bold">{eliteCount}</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Elite Matches</p>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <div className="pt-2 border-t flex items-center justify-between text-[10px] font-bold uppercase tracking-tighter">
            <span className="text-muted-foreground">System Latency</span>
            <span className="text-primary">0.42ms / Node</span>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Users className="w-4 h-4 text-orange-400" /> Pipeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative w-20 h-20">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                      data={[{ value: eliteCount }, { value: candidates.length - eliteCount }]}
                      innerRadius={25}
                      outerRadius={35}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="hsl(var(--primary))" />
                      <Cell fill="hsl(var(--muted))" />
                    </Pie>
                 </PieChart>
               </ResponsiveContainer>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold">{candidates.length}</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Parsed Profiles</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}