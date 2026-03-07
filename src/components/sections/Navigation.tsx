
"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

interface NavigationProps {
  brandName: string;
  onRegisterClick?: () => void;
}

export default function Navigation({ brandName, onRegisterClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleRegister = (e: React.MouseEvent) => {
    if (onRegisterClick) {
      e.preventDefault();
      onRegisterClick();
      setIsOpen(false);
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[60] transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-background/90 backdrop-blur-md shadow-sm py-3 border-b" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#home" className="font-headline text-2xl font-bold text-primary transition-opacity hover:opacity-80">
          {brandName}
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <Button 
            variant="default" 
            size="sm" 
            className="bg-primary hover:bg-primary/90 rounded-full px-6 transition-all active:scale-95"
            onClick={handleRegister}
          >
            Register Now
          </Button>
        </div>

        {/* Mobile Sidebar Trigger */}
        <div className="md:hidden">
          {mounted && (
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/5 z-50">
                  {isOpen ? <X className="w-6 h-6 animate-in spin-in-90 duration-300" /> : <Menu className="w-6 h-6 animate-in fade-in duration-300" />}
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-[85%] sm:w-[400px] border-l-0 shadow-2xl mt-[72px] h-[calc(100vh-72px)] p-0 focus:outline-none [&>button]:hidden"
                style={{ top: 0 }}
              >
                <div className="flex flex-col h-full bg-white">
                  <SheetHeader className="text-left px-8 py-6 border-b">
                    <SheetTitle className="font-headline text-2xl font-bold text-primary">
                      Menu
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col flex-1 px-8 py-4 overflow-y-auto">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.name}>
                        <a 
                          href={link.href} 
                          className="text-xl font-medium hover:text-primary transition-colors py-6 border-b border-muted last:border-0"
                          onClick={() => setIsOpen(false)}
                        >
                          {link.name}
                        </a>
                      </SheetClose>
                    ))}
                  </div>
                  <div className="p-8 border-t bg-background/50">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-lg py-7 rounded-2xl shadow-lg shadow-primary/20 font-bold"
                      onClick={handleRegister}
                    >
                      Register Now
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </nav>
  );
}
