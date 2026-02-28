'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileUp, X, CheckCircle2, Loader2, CloudUpload } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResumeUploaderProps {
  onFilesSelected: (files: File[]) => void;
  isProcessing: boolean;
  disabled: boolean;
}

export function ResumeUploader({ onFilesSelected, isProcessing, disabled }: ResumeUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedCount, setSelectedCount] = useState(0);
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

  const processFiles = (fileList: FileList | null) => {
    if (fileList) {
      const files = Array.from(fileList).filter(f => f.type === 'application/pdf');
      setSelectedCount(files.length);
      onFilesSelected(files);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    processFiles(e.dataTransfer.files);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    processFiles(e.target.files);
  };

  return (
    <Card className="shadow-2xl border shadow-primary/5 rounded-[2rem] overflow-hidden bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/20">
            <CloudUpload className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold tracking-tight">Resume Ingestion</CardTitle>
            <CardDescription className="text-xs font-medium uppercase tracking-wider">Neural batch processing (PDF only)</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "relative group flex flex-col items-center justify-center border-2 border-dashed rounded-[1.5rem] p-12 transition-all duration-500",
            dragActive ? "border-primary bg-primary/5 scale-[1.01]" : "border-muted-foreground/10 hover:border-primary/40 hover:bg-secondary/30",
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
          
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-secondary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500 shadow-inner">
                <FileUp className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              {selectedCount > 0 && !isProcessing && (
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center shadow-lg border-2 border-background">
                  {selectedCount}
                </div>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold tracking-tight">Drop files or click to scan</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">AI will parse contact info, skills, and history</p>
            </div>
            <Button 
              variant="default" 
              onClick={() => inputRef.current?.click()}
              disabled={disabled}
              className="mt-2 rounded-xl h-12 px-8 font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              Select PDF Resumes
            </Button>
          </div>

          {isProcessing && (
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center rounded-[1.5rem] z-20 animate-in fade-in duration-500">
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                   <Loader2 className="w-12 h-12 text-primary animate-spin" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                   </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-primary">Analyzing Logic</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Cross-referencing with JD...</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}