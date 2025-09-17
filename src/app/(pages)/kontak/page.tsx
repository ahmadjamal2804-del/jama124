
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Instagram, Facebook, Youtube } from 'lucide-react';

const TiktokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M21.18 7.55c.24-.24.4-.55.4-.88a.88.88 0 00-.88-.88h-3.48v-.03a6.88 6.88 0 00-6.87-6.87H9.82a.88.88 0 00-.88.88v11.85c0 .08 0 .15-.02.23-.1-.1-.22-.18-.34-.23a2.98 2.98 0 00-4.22 4.22 2.98 2.98 0 004.22-4.22c.03 0 .06 0 .09.02v-3.4h3.48a.88.88 0 00.88-.88V9.32a4.63 4.63 0 004.63-4.63c0-.13 0-.27-.03-.4z" />
  </svg>
);


export default function ContactPage() {
  return (
    <div className="container py-16 animate-fade-in">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          Follow Me
        </h1>
        <p className="text-lg text-muted-foreground mb-12">
          Anda dapat terhubung dengan saya melalui berbagai platform media sosial di bawah ini.
        </p>

        <Card className="max-w-sm mx-auto bg-green-600 text-primary-foreground">
          <CardHeader>
            <CardTitle>Follow Me</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center space-x-6 sm:space-x-8">
              <a href="https://www.instagram.com/ahmad.jamal2299?igsh=MXdjbmY2bzM4aHlzbQ==" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Instagram className="h-7 w-7 sm:h-8 sm:w-8" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://www.facebook.com/share/1CbLr8qTR5/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Facebook className="h-7 w-7 sm:h-8 sm:w-8" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://www.tiktok.com/@mas.jams1?_t=ZS-8zbM0ujrwX4&_r=1" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <TiktokIcon className="h-7 w-7 sm:h-8 sm:w-8" />
                <span className="sr-only">TikTok</span>
              </a>
               <a href="https://www.youtube.com/@Ahjam_cannel" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Youtube className="h-7 w-7 sm:h-8 sm:w-8" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
