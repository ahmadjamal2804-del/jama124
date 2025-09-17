
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Feather } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { SearchPopover } from '../search-popover';

const navItems = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/tulisan', label: 'Tulisan' },
];

const categories = [
    { href: '/berita', label: 'Berita' },
    { href: '/resume-buku', label: 'Resume Buku' },
    // Tambahkan kategori lain di sini jika diperlukan
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2 group">
          <Feather className="h-5 w-5 text-green-600 transition-transform duration-300 group-hover:rotate-[-15deg]" />
          <span className="font-serif text-lg font-semibold hidden sm:inline-block">Tulisan Tipis</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex md:items-center md:space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'transition-colors hover:text-primary',
                pathname === item.href ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}
            >
              {item.label}
            </Link>
          ))}
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={cn(
                'transition-colors hover:text-primary p-0 text-sm font-medium',
                pathname.startsWith('/berita') || pathname.startsWith('/resume-buku') ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}>
                Karya
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {categories.map((cat) => (
                 <DropdownMenuItem key={cat.href} asChild>
                    <Link href={cat.href}>{cat.label}</Link>
                 </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

           <Link
              href={'/kontak'}
              className={cn(
                'transition-colors hover:text-primary',
                pathname === '/kontak' ? 'text-primary font-semibold' : 'text-muted-foreground'
              )}
            >
              Media Sosial
            </Link>
        </nav>

        <div className="flex items-center space-x-2">
            <SearchPopover />
            {/* Mobile Menu Trigger */}
            <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Buka Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="left">
                <div className="flex flex-col space-y-2 p-4">
                    <Link href="/" className="mb-6 flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
                        <Feather className="h-6 w-6 text-green-600" />
                        <span className="font-serif text-xl font-bold">Tulisan Tipis</span>
                    </Link>
                    {[...navItems, ...categories, {href: '/kontak', label: 'Media Sosial'}].map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                        'text-lg p-2 rounded-md font-medium transition-colors hover:bg-accent',
                        pathname === item.href ? 'bg-accent text-primary' : 'text-muted-foreground'
                        )}
                    >
                        {item.label}
                    </Link>
                    ))}
                </div>
                </SheetContent>
            </Sheet>
            </div>
        </div>

      </div>
    </header>
  );
}
