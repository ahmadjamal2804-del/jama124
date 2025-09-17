
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type Article } from '@/lib/articles';

// Client-side article fetcher
async function fetchArticles(): Promise<Article[]> {
    const res = await fetch('/api/articles');
    if (!res.ok) {
        return [];
    }
    return res.json();
}


export function SearchPopover() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Article[]>([]);
  const [allArticles, setAllArticles] = useState<Article[]>([]);

  useEffect(() => {
    // Fetch all articles once when the popover is opened for the first time
    if (isOpen && allArticles.length === 0) {
      fetchArticles().then(setAllArticles);
    }
  }, [isOpen, allArticles.length]);


  useEffect(() => {
    if (query.length > 2 && allArticles.length > 0) {
      const lowerCaseQuery = query.toLowerCase();
      const filteredArticles = allArticles.filter(
        (article) =>
          article.title.toLowerCase().includes(lowerCaseQuery) ||
          article.excerpt.toLowerCase().includes(lowerCaseQuery)
      );
      setResults(filteredArticles);
    } else {
      setResults([]);
    }
  }, [query, allArticles]);
  
  useEffect(() => {
    if (!isOpen) {
        setQuery('');
        setResults([]);
    }
  }, [isOpen])

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Search className="h-4 w-4" />
          <span className="sr-only">Cari</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-screen max-w-sm sm:max-w-md" align="end">
        <div className="grid gap-4">
            <h4 className="font-medium leading-none">Cari Artikel</h4>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                placeholder="Ketik untuk mencari..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
                />
            </div>
            <div className="max-h-[400px] overflow-y-auto">
                {query.length > 2 && results.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                    Tidak ada hasil ditemukan.
                </p>
                )}
                <ul className="space-y-2">
                {results.map((article) => (
                    <li key={article.slug}>
                    <Link
                        href={`/artikel/${article.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="block p-3 rounded-md hover:bg-accent"
                    >
                        <p className="font-semibold text-primary">{article.title}</p>
                        <p className="text-sm text-muted-foreground">{article.excerpt}</p>
                    </Link>
                    </li>
                ))}
                </ul>
            </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
