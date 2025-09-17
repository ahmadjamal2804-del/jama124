
import { cache } from 'react';
import { placeholderArticles } from './placeholder-data';

export interface Article {
  slug: string;
  title: string;
  date: string;
  category: 'Artikel' | 'Opini' | 'Berita' | 'Resume Buku';
  excerpt: string;
  content: string;
  image: string;
  imageHint: string;
}

// All functions now return static data from placeholder-data.ts

export const getArticles = cache(async (): Promise<Article[]> => {
    // Sort by date descending
    const sortedArticles = [...placeholderArticles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return Promise.resolve(sortedArticles);
});


export const getArticleBySlug = cache(async (slug: string): Promise<Article | null> => {
    const article = placeholderArticles.find(a => a.slug === slug) || null;
    return Promise.resolve(article);
});
