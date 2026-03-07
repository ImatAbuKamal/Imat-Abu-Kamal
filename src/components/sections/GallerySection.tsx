
"use client";

import Image from "next/image";
import { GalleryItem } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GallerySectionProps {
  items: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-24 px-6 bg-white/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-6xl text-primary mb-6 font-headline font-bold">Portfolio Highlights</h2>
          <div className="w-24 h-1.5 bg-secondary rounded-full mx-auto mb-8" />
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
            A selection of projects where creativity meets technology to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-xl group hover:shadow-2xl transition-all duration-500 rounded-3xl bg-white">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 font-headline text-primary">{item.title}</h3>
                
                <div className="mb-8">
                  <p className="text-xs font-bold uppercase text-muted-foreground/60 mb-3 tracking-widest">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {item.learned.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-[11px] px-3 py-1 uppercase font-bold text-secondary border-secondary/20 bg-secondary/5">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase text-muted-foreground/60 mb-3 tracking-widest">Impact & Results</p>
                  <ul className="text-sm text-muted-foreground font-medium space-y-2">
                    {item.results.map((res, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                        {res}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
