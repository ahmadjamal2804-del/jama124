
import { getArticles } from '@/lib/articles';
import { NextResponse } from 'next/server';

// This API route will be used by client components that need to list all articles
// (e.g., search popover, related articles)

export const revalidate = 0; // Don't cache this route

export async function GET() {
  // Data is fetched from static placeholder data now
  const articles = await getArticles();
  return NextResponse.json(articles);
}
