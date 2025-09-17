
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { type Article } from '@/lib/articles';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

interface RelatedArticlesProps {
  currentArticle: Article;
  allArticles: Article[];
}

export function RelatedArticles({ currentArticle, allArticles }: RelatedArticlesProps) {
  const [suggestions, setSuggestions] = useState<Article[]>([]);

  useEffect(() => {
    // Find related articles by taking the 3 most recent articles that are not the current one.
    const related = allArticles
      .filter(a => a.slug !== currentArticle.slug)
      .slice(0, 3);

    setSuggestions(related);
  }, [currentArticle.slug, allArticles]);

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight mb-6">Anda mungkin juga suka</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {suggestions.map((article) => (
          <Link href={`/artikel/${article.slug}`} key={article.slug} className="group block">
            <Card className="h-full transition-all duration-300 hover:bg-accent hover:-translate-y-1 hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">{article.title}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
