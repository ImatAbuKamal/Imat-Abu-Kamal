
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { CarouselItem as CarouselItemType } from "@/types";
import Autoplay from "embla-carousel-autoplay";

interface HeroCarouselProps {
  items: CarouselItemType[];
}

export default function HeroCarousel({ items }: HeroCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  if (!items || items.length === 0) return null;

  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] overflow-hidden scroll-mt-0">
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="h-full ml-0">
          {items.map((item, index) => (
            <CarouselItem key={index} className="pl-0 h-[80vh] min-h-[600px] relative">
              <div className="absolute inset-0 bg-black/50 z-10" />
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
                <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
                  <h1 className="text-4xl md:text-7xl text-white font-headline font-bold mb-6 leading-tight drop-shadow-2xl">
                    {item.title}
                  </h1>
                  <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-medium drop-shadow-lg">
                    {item.description}
                  </p>
                  <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-10 h-14 text-xl shadow-xl transition-transform hover:scale-105">
                    <a href={item.link.startsWith('#') ? item.link : `#${item.link}`}>Explore More</a>
                  </Button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-8 text-white bg-white/20 hover:bg-white/40 border-none hidden md:flex scale-125" />
        <CarouselNext className="right-8 text-white bg-white/20 hover:bg-white/40 border-none hidden md:flex scale-125" />
      </Carousel>
    </section>
  );
}
