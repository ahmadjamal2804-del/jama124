
import { notFound } from 'next/navigation';
import { getArticles, getArticleBySlug } from '@/lib/articles';
import Image from 'next/image';
import { RelatedArticles } from '@/components/related-articles';
import { ShareButtons } from '@/components/share-buttons';
import { transformGoogleDriveUrl } from '@/lib/utils';
import type { Metadata } from 'next';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
    const article = await getArticleBySlug(params.slug);

    if (!article) {
        return {
            title: 'Tidak Ditemukan'
        }
    }

    return {
        title: article.title,
        description: article.excerpt,
        openGraph: {
            title: article.title,
            description: article.excerpt,
            images: [
                {
                    url: transformGoogleDriveUrl(article.image),
                    width: 1200,
                    height: 630,
                    alt: article.title,
                },
            ],
        },
    }
}


export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// Helper function to format plain text to HTML paragraphs
const formatContent = (content: string) => {
  if (!content) return '';
  if (content.includes('<p>') || content.includes('<h2>')) {
    // If it already contains HTML, render it as is.
    return content;
  }
  // Otherwise, wrap paragraphs in <p> tags.
  return content
    .split('\\n')
    .filter(p => p.trim() !== '')
    .map(p => `<p>${p}</p>`)
    .join('');
};

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticleBySlug(params.slug);
  const allArticles = await getArticles();

  if (!article) {
    notFound();
  }

  return (
    <article className="animate-fade-in">
      <div className="container py-8 md:py-16">
        <div className="max-w-3xl mx-auto">
          <header className="mb-8 md:mb-12 text-center">
            <p className="text-muted-foreground text-sm md:text-base mb-4">{article.date} • {article.category}</p>
            <h1 className="text-3xl md:text-5xl font-serif font-medium tracking-tight leading-tight mb-6">
              {article.title}
            </h1>
            <div className="flex justify-center">
                <ShareButtons article={article} />
            </div>
          </header>

          {article.image && (
            <div className="relative w-full aspect-[16/9] mb-8 md:mb-12">
                <Image
                src={transformGoogleDriveUrl(article.image)}
                alt={article.title}
                fill
                data-ai-hint={article.imageHint}
                className="object-cover rounded-lg shadow-md"
                priority
                />
            </div>
          )}

          <div
            className="prose-styling"
            dangerouslySetInnerHTML={{ __html: formatContent(article.content) }}
          />

          <hr className="my-12 md:my-16" />

          <RelatedArticles currentArticle={article} allArticles={allArticles} />

        </div>
      </div>
    </article>
  );
}
