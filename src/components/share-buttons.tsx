
'use client';

import { useState, useEffect } from 'react';
import { Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Article } from '@/lib/articles';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);
  
interface ShareButtonsProps {
  article: Article;
}

export function ShareButtons({ article }: ShareButtonsProps) {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    // This ensures window is available and runs only on the client side
    setCurrentUrl(window.location.href);
  }, []);

  if (!currentUrl) {
    return null; // Don't render anything on the server or before URL is available
  }

  const text = `Baca tulisan menarik: "${article.title}"`;
  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(currentUrl);

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  // Instagram sharing from web is limited. This opens the app but doesn't pre-fill content.
  const instagramUrl = `https://www.instagram.com/`;

  return (
    <div className="flex items-center space-x-2">
       <p className="text-sm font-medium text-muted-foreground mr-2">Bagikan:</p>
      <Button
        variant="outline"
        size="icon"
        asChild
        className="h-9 w-9"
      >
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Bagikan ke WhatsApp">
          <WhatsAppIcon className="h-4 w-4" />
        </a>
      </Button>
      <Button
        variant="outline"
        size="icon"
        asChild
        className="h-9 w-9"
      >
        <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Bagikan ke Facebook">
          <Facebook className="h-4 w-4" />
        </a>
      </Button>
      <Button
        variant="outline"
        size="icon"
        asChild
        className="h-9 w-9"
      >
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Bagikan ke Instagram">
          <Instagram className="h-4 w-4" />
        </a>
      </Button>
    </div>
  );
}
