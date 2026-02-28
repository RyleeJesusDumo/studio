'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileUp, X, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResumeUploaderProps {
  onFilesSelected: (files: File[]) => void;
  isProcessing: boolean;
  disabled: boolean;
}

export function ResumeUploader({ onFilesSelected, isProcessing, disabled }: ResumeUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
      onFilesSelected(files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const files = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
      onFilesSelected(files);
    }
  };

  return (
    <Card className="shadow-sm border-2 overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-accent/10 text-accent">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-headline">Resume Upload</CardTitle>
            <CardDescription>Upload candidate resumes in PDF format</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "relative group flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 transition-all duration-200",
            dragActive ? "border-accent bg-accent/5" : "border-muted-foreground/20 hover:border-accent/50",
            disabled && "opacity-50 cursor-not-allowed pointer-events-none"
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            multiple
            accept="application/pdf"
            onChange={handleChange}
          />
          
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileUp className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <p className="text-lg font-medium">Drag and drop resumes here</p>
              <p className="text-sm text-muted-foreground">or click to browse files</p>
            </div>
            <Button 
              variant="outline" 
              onClick={() => inputRef.current?.click()}
              disabled={disabled}
              className="mt-2"
            >
              Choose Files
            </Button>
            <p className="text-xs text-muted-foreground pt-4">Supported: PDF files only</p>
          </div>

          {isProcessing && (
            <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center rounded-xl z-10">
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <p className="text-sm font-medium">Processing Batch...</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}