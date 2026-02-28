'use client';

import { CandidateResult } from '@/lib/types';
import { CandidateCard } from './candidate-card';
import { LayoutList, Search, SortAsc, SortDesc } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';

interface CandidateListProps {
  candidates: CandidateResult[];
}

export function CandidateList({ candidates }: CandidateListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const filteredAndSortedCandidates = useMemo(() => {
    return candidates
      .filter(c => 
        c.parsedData.contactInfo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.parsedData.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      .sort((a, b) => {
        return sortOrder === 'desc' ? b.matchScore - a.matchScore : a.matchScore - b.matchScore;
      });
  }, [candidates, searchQuery, sortOrder]);

  if (candidates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-50">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
          <LayoutList className="w-10 h-10 text-muted-foreground" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">No Results Yet</h3>
          <p className="text-sm max-w-[250px]">Upload resumes and provide a job description to see AI rankings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between bg-card p-4 rounded-xl border border-muted shadow-sm">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search candidates or skills..." 
            className="pl-9 bg-background/50 border-none ring-offset-background"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-tight">Sort by Score</span>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8" 
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
          >
            {sortOrder === 'desc' ? <SortDesc className="w-4 h-4" /> : <SortAsc className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {filteredAndSortedCandidates.map((candidate, index) => (
          <CandidateCard 
            key={candidate.id} 
            candidate={candidate} 
            rank={sortOrder === 'desc' ? index + 1 : filteredAndSortedCandidates.length - index} 
          />
        ))}
      </div>
    </div>
  );
}