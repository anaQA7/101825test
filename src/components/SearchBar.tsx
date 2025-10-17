'use client';

import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch?.(query);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white">
      <div className="flex items-center gap-2 p-2 border rounded-full shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex items-center flex-1 px-4">
          <MapPin className="w-5 h-5 text-muted-foreground mr-2" />
          <Input
            type="text"
            placeholder="Search destinations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
          />
        </div>
        <Button 
          onClick={handleSearch}
          size="icon"
          className="rounded-full h-12 w-12 bg-primary hover:bg-primary/90"
        >
          <Search className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
