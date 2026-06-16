"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { Icons } from "@/components/icons";

const solutions = [
  { title: "Parasols", href: "/solutions/parasols", image: "https://images.unsplash.com/photo-1590490359854-4bebc9fa4ba9?w=800&q=80" },
  { title: "Pergolas", href: "/solutions/pergolas", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" },
  { title: "Awnings", href: "/solutions/awnings", image: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80" },
  { title: "Customisation", href: "/solutions/customisation", image: "https://images.unsplash.com/photo-1542314831-c5a4d1011d61?w=800&q=80" },
  { title: "Textile Architecture", href: "/solutions/textile", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80" },
  { title: "Pools", href: "/solutions/pools", image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80" },
];

export function SolutionsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps"
  });
  
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 md:py-32 bg-[#EAE6DF] text-[#1c1c1c]">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* WE TRANSFORM SPACES Header */}
        <div className="flex flex-col mb-24">
          <span className="uppercase tracking-widest text-[11px] font-bold mb-6 block text-[#1c1c1c]">
            CUSTOM OUTDOOR SOLUTIONS
          </span>
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[7.5rem] font-medium uppercase leading-[0.9] text-[#1c1c1c] max-w-5xl tracking-tighter">
              WE TRANSFORM SPACES INTO STORIES IN THE OPEN AIR
            </h1>
            <div className="flex flex-col md:min-w-[300px] mt-2 md:mt-0">
               <p className="text-sm font-medium leading-relaxed mb-6">
                 With over 40 years of experience, our solutions combine efficiency, innovation, elegance, and durability, providing unique comfort in any environment.
               </p>
               <Link 
                  href="/company" 
                  className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest hover:text-[#B87D56] transition-colors w-fit"
                >
                  DISCOVER MORE
                  <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex justify-end mb-8 gap-4">
          <button onClick={scrollPrev} className="w-12 h-12 rounded-full border border-[#1c1c1c]/20 flex items-center justify-center hover:bg-[#1c1c1c] hover:text-[#EAE6DF] transition-colors">
            <Icons.ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <button onClick={scrollNext} className="w-12 h-12 rounded-full border border-[#1c1c1c]/20 flex items-center justify-center hover:bg-[#1c1c1c] hover:text-[#EAE6DF] transition-colors">
            <Icons.ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Embla Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {solutions.map((solution, index) => {
              const isActive = index === selectedIndex;
              return (
                <div 
                  key={solution.title} 
                  className="flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_35%] min-w-0"
                >
                  <Link href={solution.href} className="group block">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      {/* Using unoptimized images to avoid Next Image complexities in the clone template */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={solution.image} 
                        alt={solution.title} 
                        className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                      />
                    </div>
                    
                    {/* Active State Container */}
                    <div className={`p-6 flex items-center justify-between transition-colors duration-500 border-b border-[#1c1c1c]/10 mt-4`}>
                      <h3 className="font-heading text-3xl font-medium">{solution.title}</h3>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
