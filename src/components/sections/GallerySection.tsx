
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
    <section id="gallery" className="py-24 px-6 bg-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl text-primary mb-4 font-headline">Portfolio Highlights</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of projects where creativity meets technology to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-lg group hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 font-headline">{item.title}</h3>
                
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase text-muted-foreground mb-2 tracking-wider">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {item.learned.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-[10px] uppercase font-bold text-primary/70">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase text-muted-foreground mb-2 tracking-wider">Impact & Results</p>
                  <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                    {item.results.map((res, i) => (
                      <li key={i}>{res}</li>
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
