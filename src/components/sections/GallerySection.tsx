
"use client";

import Image from "next/image";
import { GalleryItem } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GallerySectionProps {
  items: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <section id="gallery" className="py-24 px-6 bg-white/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-6xl text-primary mb-6 font-headline font-bold tracking-tight">
            Portfolio Highlights
          </h2>
          <div className="w-24 h-1.5 bg-secondary rounded-full mx-auto mb-8" />
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
            Kumpulan proyek yang menggabungkan kreativitas dan teknologi untuk hasil yang luar biasa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, index) => {
            // Memproses data secara robust: bisa berupa array atau string
            const learnedList = Array.isArray(item.learned)
              ? item.learned
              : (typeof item.learned === 'string' 
                  ? item.learned.split(';').map(s => s.trim()).filter(s => s !== "") 
                  : []);
              
            const resultsList = Array.isArray(item.results)
              ? item.results
              : (typeof item.results === 'string'
                  ? item.results.split(';').map(s => s.trim()).filter(s => s !== "")
                  : []);

            return (
              <Card key={index} className="overflow-hidden border-none shadow-xl group hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-white flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                <CardContent className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-6 font-headline text-primary group-hover:text-secondary transition-colors">
                    {item.title}
                  </h3>
                  
                  <div className="mb-8">
                    <p className="text-[10px] font-bold uppercase text-muted-foreground/60 mb-3 tracking-[0.2em]">
                      Tech Stack / Learned
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {learnedList.length > 0 ? learnedList.map((tech, i) => (
                        <Badge 
                          key={i} 
                          variant="secondary" 
                          className="text-[11px] px-3 py-1 font-bold bg-secondary/10 text-secondary border-none"
                        >
                          {tech}
                        </Badge>
                      )) : <span className="text-sm text-muted-foreground italic">No skills listed</span>}
                    </div>
                  </div>

                  <div className="mt-auto">
                    <p className="text-[10px] font-bold uppercase text-muted-foreground/60 mb-3 tracking-[0.2em]">
                      Impact & Results
                    </p>
                    <ul className="text-sm text-muted-foreground font-medium space-y-2.5">
                      {resultsList.length > 0 ? resultsList.map((res, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                          <span className="leading-tight">{res}</span>
                        </li>
                      )) : <li className="text-sm italic">No results documented</li>}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
