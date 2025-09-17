
import { getArticles } from '@/lib/articles';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { transformGoogleDriveUrl } from '@/lib/utils';

export default async function Home() {
  const articles = await getArticles();
  const headlineArticle = articles[0];
  const latestArticles = articles.slice(1, 5);
  const opinionArticles = articles.filter(article => article.category === 'Opini').slice(0, 2);
  const newsArticles = articles.filter(article => article.category === 'Berita').slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Headline Section */}
      <section className="container py-8 md:py-16">
        {headlineArticle && (
          <Link href={`/artikel/${headlineArticle.slug}`} className="group block">
            <Card className="flex flex-col md:flex-row flex-wrap overflow-hidden border-none shadow-none bg-transparent rounded-lg">
              {headlineArticle.image && (
                <div className="md:w-1/2 relative aspect-[16/9] md:aspect-auto">
                  <Image
                    src={transformGoogleDriveUrl(headlineArticle.image)}
                    alt={`Gambar thumbnail untuk ${headlineArticle.title}`}
                    fill
                    data-ai-hint={headlineArticle.imageHint}
                    className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                    priority
                  />
                </div>
              )}
              <div className="w-full md:w-1/2 flex flex-col justify-center p-0 md:pl-12 pt-8 md:pt-0">
                <p className="text-sm text-muted-foreground mb-2 md:mb-4">{headlineArticle.date} • {headlineArticle.category}</p>
                <h1 className="text-3xl md:text-5xl font-serif font-medium tracking-tight leading-tight mb-4 md:mb-6 group-hover:text-primary transition-colors">
                  {headlineArticle.title}
                </h1>
                <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8">
                  {headlineArticle.excerpt}
                </p>
                <div className="flex">
                    <Button variant="link" className="p-0 text-base md:text-lg text-primary group-hover:underline">
                        Baca selengkapnya →
                    </Button>
                </div>
              </div>
            </Card>
          </Link>
        )}
      </section>

      {/* Latest Articles Section */}
      <section className="container pb-16 md:pb-24">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tighter mb-8 font-serif">Tulisan Terbaru</h2>
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2">
          {latestArticles.map((article) => (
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
         <div className="text-center mt-12">
            <Link href="/tulisan" className="text-primary hover:underline font-medium">
              Lihat semua tulisan →
            </Link>
        </div>
      </section>

      {/* Opinion Section */}
      {opinionArticles.length > 0 && (
         <section className="bg-muted/50">
            <div className="container py-16 md:py-24">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tighter mb-8 font-serif">Opini Pilihan</h2>
                 <div className="grid gap-8 sm:gap-10 md:grid-cols-2">
                {opinionArticles.map((article) => (
                    <Link href={`/artikel/${article.slug}`} key={article.slug} className="group block">
                         <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-background rounded-lg">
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
         </section>
      )}

      {/* News Section */}
      {newsArticles.length > 0 && (
          <section className="container py-16 md:py-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter mb-8 font-serif">Berita Terhangat</h2>
            <div className="grid gap-8 sm:gap-12">
            {newsArticles.map((article) => (
                <Link href={`/artikel/${article.slug}`} key={article.slug} className="group block">
                    <Card className="flex flex-col md:flex-row items-center overflow-hidden transition-all duration-300 hover:bg-muted/50 p-4 rounded-lg -mx-4">
                        {article.image && (
                            <div className="w-full md:w-1/4 relative aspect-[16/9] rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                                src={transformGoogleDriveUrl(article.image)}
                                alt={`Gambar thumbnail untuk ${article.title}`}
                                fill
                                data-ai-hint={article.imageHint}
                                className="object-cover group-hover:scale-105 transition-transform"
                            />
                            </div>
                        )}
                        <div className="flex flex-col justify-center p-0 md:pl-6 pt-6 md:pt-0 flex-grow w-full">
                            <p className="text-sm text-muted-foreground mb-2">{article.date} • {article.category}</p>
                            <h3 className="text-xl font-serif font-medium group-hover:text-primary transition-colors">
                                {article.title}
                            </h3>
                             <p className="text-muted-foreground mt-2 text-sm">{article.excerpt}</p>
                        </div>
                    </Card>
                </Link>
            ))}
            </div>
             <div className="text-center mt-12">
                <Link href="/berita" className="text-primary hover:underline font-medium">
                    Lihat semua berita →
                </Link>
            </div>
          </section>
      )}

    </div>
  );
}
