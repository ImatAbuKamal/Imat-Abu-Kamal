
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
    <section id="home" className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="h-full ml-0">
          {items.map((item, index) => (
            <CarouselItem key={index} className="pl-0 h-[70vh] min-h-[500px] relative">
              <div className="absolute inset-0 bg-black/40 z-10" />
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
                <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <h1 className="text-4xl md:text-6xl text-white mb-6 leading-tight drop-shadow-lg">
                    {item.title}
                  </h1>
                  <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
                    {item.description}
                  </p>
                  <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8 text-lg">
                    <Link href={item.link}>Explore More</Link>
                  </Button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-8 text-white bg-white/20 hover:bg-white/40 border-none hidden md:flex" />
        <CarouselNext className="right-8 text-white bg-white/20 hover:bg-white/40 border-none hidden md:flex" />
      </Carousel>
    </section>
  );
}
