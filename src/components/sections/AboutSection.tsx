
"use client";

import Image from "next/image";
import { AboutData } from "@/types";
import { Badge } from "@/components/ui/badge";

interface AboutSectionProps {
  data: AboutData;
}

export default function AboutSection({ data }: AboutSectionProps) {
  const skillList = data.skills?.split(';') || [];

  return (
    <section id="about" className="py-24 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-auto md:h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
            <Image
              src={data.imageUrl}
              alt={data.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl" />
          </div>
          
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl md:text-6xl text-primary font-headline font-bold">
              {data.title}
            </h2>
            <div className="w-24 h-1.5 bg-secondary rounded-full" />
            <p className="text-xl text-muted-foreground leading-relaxed whitespace-pre-line font-medium">
              {data.description}
            </p>
            
            <div className="mt-6">
              <h3 className="text-2xl font-bold mb-6 font-headline flex items-center gap-3 text-foreground/80">
                Expertise & Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillList.map((skill, i) => (
                  <Badge 
                    key={i} 
                    variant="secondary" 
                    className="px-5 py-2 text-sm font-semibold rounded-full bg-secondary/10 text-secondary border-none hover:bg-secondary hover:text-secondary-foreground transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
