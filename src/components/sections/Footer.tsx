
"use client";

import { FooterData } from "@/types";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

interface FooterProps {
  data: FooterData;
}

export default function Footer({ data }: FooterProps) {
  // Mapping social icons to their respective data keys
  const socialIcons = [
    { Icon: Facebook, href: data.facebook },
    { Icon: Twitter, href: data.twitter },
    { Icon: Instagram, href: data.instagram },
    { Icon: Linkedin, href: data.linkedin },
    { Icon: Github, href: data.github },
  ];

  return (
    <footer className="bg-background py-20 px-6 border-t border-border/40">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Brand Logo */}
        <Link href="#home" className="font-headline text-3xl font-bold text-primary mb-10 transition-transform hover:scale-105 active:scale-95">
          NexFolio<span className="text-secondary">Connect</span>
        </Link>
        
        {/* Social Media Icons - Filter out '#' or empty links */}
        <div className="flex gap-6 mb-14">
          {socialIcons.map(({ Icon, href }, i) => (
            href && href !== '#' && href !== '' && (
              <a 
                key={i} 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl border border-border/60 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <Icon className="w-5 h-5" />
              </a>
            )
          ))}
        </div>
        
        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-10 mb-14 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          <a href="#home" className="hover:text-primary transition-colors">Home</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
        
        {/* Divider */}
        <div className="w-full max-w-lg h-px bg-gradient-to-r from-transparent via-border to-transparent mb-10" />
        
        {/* Copyright */}
        <p className="text-muted-foreground text-sm font-medium">
          &copy; {data.copyright || '2026 NexFolio Connect'}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
