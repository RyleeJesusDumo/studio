'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText } from 'lucide-react';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function JobDescriptionInput({ value, onChange, disabled }: JobDescriptionInputProps) {
  return (
    <Card className="shadow-sm border-2">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-headline">Job Description</CardTitle>
            <CardDescription>Enter the role requirements to screen against</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <Label htmlFor="jd" className="sr-only">Job Description Text</Label>
          <Textarea
            id="jd"
            placeholder="Paste the full job description here... (e.g., Senior Software Engineer at TalentMatch AI...)"
            className="min-h-[200px] resize-none focus-visible:ring-primary"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
          />
        </div>
      </CardContent>
    </Card>
  );
}