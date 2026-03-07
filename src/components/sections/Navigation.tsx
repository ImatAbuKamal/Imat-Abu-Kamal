
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

interface NavigationProps {
  onRegisterClick?: () => void;
}

export default function Navigation({ onRegisterClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleRegister = (e: React.MouseEvent) => {
    if (onRegisterClick) {
      e.preventDefault();
      onRegisterClick();
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="font-headline text-2xl font-bold text-primary">
          NexFolio<span className="text-secondary">Connect</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button 
            variant="default" 
            size="sm" 
            className="bg-primary hover:bg-primary/90 rounded-full px-6"
            onClick={handleRegister}
          >
            Register Now
          </Button>
        </div>

        {/* Mobile Sidebar Trigger (Right side) */}
        <div className="md:hidden">
          {mounted ? (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader className="text-left border-b pb-4 mb-6">
                  <SheetTitle className="font-headline text-2xl font-bold text-primary">
                    NexFolio<span className="text-secondary">Connect</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.name}>
                      <Link 
                        href={link.href} 
                        className="text-xl font-medium hover:text-primary transition-colors py-2"
                      >
                        {link.name}
                      </Link>
                    </SheetClose>
                  ))}
                  <div className="pt-6 border-t mt-4">
                    <SheetClose asChild>
                      <Button 
                        className="w-full bg-primary hover:bg-primary/90 text-lg py-6 rounded-xl"
                        onClick={handleRegister}
                      >
                        Register Now
                      </Button>
                    </SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          ) : (
            <div className="w-10 h-10" /> // Placeholder to maintain spacing during hydration
          )}
        </div>
      </div>
    </nav>
  );
}
