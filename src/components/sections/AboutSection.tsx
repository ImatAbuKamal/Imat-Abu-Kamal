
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
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-auto md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src={data.imageUrl}
              alt={data.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl md:text-5xl text-primary font-headline">
              {data.title}
            </h2>
            <div className="w-20 h-1 bg-secondary rounded-full" />
            <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
              {data.description}
            </p>
            
            <div className="mt-4">
              <h3 className="text-xl font-bold mb-4 font-headline">Expertise & Skills</h3>
              <div className="flex flex-wrap gap-3">
                {skillList.map((skill, i) => (
                  <Badge 
                    key={i} 
                    variant="secondary" 
                    className="px-4 py-1.5 text-sm font-medium rounded-full bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors"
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
