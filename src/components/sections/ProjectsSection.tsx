"use client";

import Link from "next/link";
import { Icons } from "@/components/icons";

const projects = [
  { title: "SANTIAGO BERNABÉU STADIUM", location: "Madrid", href: "/landmark-projects/santiago-bernabeu-stadium" },
  { title: "SAN MAMÉS STADIUM", location: "Bilbao", href: "/landmark-projects/san-mames-stadium" },
  { title: "GRAND PALAIS ÉPHÉMÈRE", location: "Paris", href: "/landmark-projects/grand-palais-ephemere" },
  { title: "SON MOIX STADIUM", location: "Mallorca", href: "/landmark-projects/son-moix-stadium" },
  { title: "RIXOS PREMIUM DUBROVNIK HOTEL", location: "Dubrovnik, Croatia", href: "/landmark-projects/rixos-premium-dubrovnik-hotel" },
  { title: "METT BARCELONA HOTEL", location: "Barcelona, Spain", href: "/landmark-projects/mett-barcelona" },
  { title: "TENERIFE TOP TRAINING", location: "Tenerife", href: "/landmark-projects/tenerife-top-training" },
];

export function ProjectsSection() {
  return (
    <section className="py-24 md:py-32 bg-background text-foreground overflow-hidden border-t border-black/10">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-6 block">
            LANDMARK PROJECTS
          </span>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-medium uppercase leading-[1.1] max-w-4xl tracking-tight">
            WE CREATE UNIQUE SPACES THAT DEFINE NEW TRENDS
          </h2>
        </div>

        {/* Editorial Layout: Left Image, Center List, Right Image */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-8">
          
          {/* Left Flanking Image */}
          <div className="hidden lg:block w-1/4 sticky top-32">
            <div className="aspect-[3/4] bg-muted w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=600&q=80" 
                alt="Architecture detail" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
          </div>

          {/* Center Vertical List */}
          <div className="w-full lg:w-2/4 flex flex-col items-center">
            {projects.map((project, i) => (
              <Link
                key={project.title}
                href={project.href}
                className="group flex flex-col items-center text-center py-8 border-b border-black/10 w-full last:border-0"
              >
                <span className="uppercase text-xs font-bold tracking-widest mb-3 opacity-50 group-hover:opacity-100 group-hover:text-primary transition-all duration-300">
                  {project.location}
                </span>
                <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium uppercase group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
              </Link>
            ))}
            
            <div className="mt-16">
              <Link 
                href="/landmark-projects" 
                className="group flex items-center gap-4 border border-foreground px-8 py-4 uppercase font-bold tracking-wider text-xs hover:bg-foreground hover:text-white transition-colors duration-300 whitespace-nowrap"
              >
                GET INSPIRED BY OUR PROJECTS
                <Icons.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Flanking Image */}
          <div className="hidden lg:block w-1/4 sticky top-64">
            <div className="aspect-[3/4] bg-muted w-full overflow-hidden mt-32">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd64bd2b?w=600&q=80" 
                alt="Architecture wide" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
