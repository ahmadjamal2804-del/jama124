
'use server';

import { revalidatePath } from 'next/cache';
import { suggestRelatedArticles } from '@/ai/flows/suggest-related-articles';
import { Article } from '@/lib/articles';

export async function getRelatedArticles(articleContent: string, currentArticleTitle: string) {
  try {
    const result = await suggestRelatedArticles({ articleContent, currentArticleTitle });
    return result.relatedArticles || [];
  } catch (error) {
    console.error('Error fetching related articles:', error);
    return [];
  }
}
