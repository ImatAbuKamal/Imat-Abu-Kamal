
"use client";

import { FooterData } from "@/types";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

interface FooterProps {
  data: FooterData;
}

export default function Footer({ data }: FooterProps) {
  const socialIcons = [
    { Icon: Facebook, href: data.facebook },
    { Icon: Twitter, href: data.twitter },
    { Icon: Instagram, href: data.instagram },
    { Icon: Linkedin, href: data.linkedin },
    { Icon: Github, href: data.github },
  ];

  return (
    <footer className="bg-background py-16 px-6 border-t">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <Link href="/" className="font-headline text-3xl font-bold text-primary mb-8">
          NexFolio<span className="text-secondary">Connect</span>
        </Link>
        
        <div className="flex gap-6 mb-12">
          {socialIcons.map(({ Icon, href }, i) => (
            href && href !== '#' && (
              <a 
                key={i} 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
              </a>
            )
          ))}
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 mb-12 text-sm font-medium text-muted-foreground">
          <Link href="#" className="hover:text-primary transition-colors">Home</Link>
          <Link href="#about" className="hover:text-primary transition-colors">About</Link>
          <Link href="#gallery" className="hover:text-primary transition-colors">Gallery</Link>
          <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
          <Link href="#register" className="hover:text-primary transition-colors">Privacy Policy</Link>
        </div>
        
        <p className="text-muted-foreground text-sm">
          &copy; {data.copyright || '2026 NexFolio Connect'}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
