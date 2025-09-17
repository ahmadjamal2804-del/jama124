
import { getArticleBySlug } from '@/lib/articles';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const slug = params.slug;
    if (!slug) {
        return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }
    // Data is fetched from static placeholder data now
    const article = await getArticleBySlug(slug);

    if (!article) {
        return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json(article);

  } catch (error) {
    console.error(`Error fetching article with slug ${params.slug}:`, error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
