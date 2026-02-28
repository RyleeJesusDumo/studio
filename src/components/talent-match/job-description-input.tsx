'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText, Target } from 'lucide-react';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function JobDescriptionInput({ value, onChange, disabled }: JobDescriptionInputProps) {
  return (
    <Card className="shadow-2xl border shadow-primary/5 rounded-[2rem] overflow-hidden bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold tracking-tight">Requirement Logic</CardTitle>
            <CardDescription className="text-xs font-medium uppercase tracking-wider">Define the ideal candidate profile</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <Label htmlFor="jd" className="sr-only">Job Description Text</Label>
          <div className="relative group">
            <div className="absolute -inset-[1px] bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <Textarea
              id="jd"
              placeholder="Paste the target job description or key requirements here. The more detail you provide, the better the AI can semantically match candidates..."
              className="relative min-h-[220px] rounded-2xl border shadow-inner bg-background/50 focus-visible:ring-primary/30 focus-visible:ring-offset-0 resize-none font-medium leading-relaxed placeholder:text-muted-foreground/50 transition-all duration-300"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              disabled={disabled}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}