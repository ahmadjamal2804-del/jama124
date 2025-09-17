
import { getArticles } from '@/lib/articles';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { transformGoogleDriveUrl } from '@/lib/utils';

export default async function ResumeBukuPage() {
  const articles = await getArticles();
  const resumeArticles = articles.filter(article => article.category === 'Resume Buku');

  return (
    <div className="container py-16 animate-fade-in">
      <header className="max-w-2xl mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight mb-4">
          Resume Buku
        </h1>
        <p className="text-lg text-muted-foreground">
          Kumpulan ringkasan dan ulasan dari berbagai buku yang telah saya baca.
        </p>
      </header>
      <div className="grid gap-8 sm:gap-10 md:grid-cols-2">
        {resumeArticles.map((article) => (
          <Link href={`/artikel/${article.slug}`} key={article.slug} className="group block">
            <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border rounded-lg">
                {article.image && (
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                    <Image
                        src={transformGoogleDriveUrl(article.image)}
                        alt={`Gambar thumbnail untuk ${article.title}`}
                        fill
                        data-ai-hint={article.imageHint}
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                </div>
                )}
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <CardHeader className="p-0">
                    <p className="text-sm text-muted-foreground mb-2">{article.date} • {article.category}</p>
                    <CardTitle className="text-xl md:text-2xl font-serif font-medium group-hover:text-primary transition-colors">
                        {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 mt-3 flex-grow">
                    <CardDescription>{article.excerpt}</CardDescription>
                  </CardContent>
                </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
