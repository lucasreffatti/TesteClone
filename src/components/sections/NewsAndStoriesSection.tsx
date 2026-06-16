"use client";

import Link from "next/link";
import { Icons } from "@/components/icons";

const news = [
  {
    title: "Types of parasols in architecture and hospitality",
    date: "12 Jun 2026",
    category: "Sun shading",
    excerpt: "Choosing between the different types of parasols is not merely an aesthetic matter. In architecture projects and hospitality spaces...",
    href: "/news/types-parasols-architecture"
  },
  {
    title: "How to choose your parasol",
    date: "25 May 2026",
    category: "Sun shading",
    excerpt: "Knowing how to choose an umbrella is not just a matter of taste: it means deciding on size, opening mechanism, base, fabric...",
    href: "/news/how-to-choose-parasol"
  },
  {
    title: "Smart pergolas: definition and functionalities",
    date: "10 Feb 2026",
    category: "Sun shading",
    excerpt: "Discover what a smart pergola is, how it works and its functionalities. Automation, sensors and home automation for total comfort...",
    href: "/news/smart-pergolas"
  },
  {
    title: "What is a bioclimatic pergola?",
    date: "02 Feb 2026",
    category: "Sun shading",
    excerpt: "Discover what a bioclimatic pergola is, how it works and its advantages. Control light, ventilation and rain to enjoy your terrace...",
    href: "/news/bioclimatic-pergola"
  }
];

const stories = [
  {
    title: "IASO'S NEW WEBSITE RECOGNISED AT THE CSS DESIGN AWARDS",
    date: "10 Apr 2026",
    category: "News",
    excerpt: "IASO's new website has been awarded at the CSS Design Awards with recognitions in the UI, UX and Innovation categories...",
    href: "/stories/css-design-awards"
  },
  {
    title: "IASO AT REBUILD 2026: NEW MODULAR STRUCTURES",
    date: "31 Mar 2026",
    category: "News",
    excerpt: "At REBUILD 2026, IASO presented a new range of modular structures within its Textile Architecture line. The proposal responds...",
    href: "/stories/rebuild-2026"
  },
  {
    title: "PISCINA BARCELONA 2025: INNOVATION IN SAFETY AND DESIGN",
    date: "10 Dec 2025",
    category: "News",
    excerpt: "At the latest edition of Piscina Barcelona, held last November, we shared a very simple idea with visitors and clients...",
    href: "/stories/piscina-barcelona"
  }
];

export function NewsAndStoriesSection() {
  return (
    <div className="bg-accent/10">
      {/* News Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                IASO NEWS
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase leading-[1.1] max-w-2xl">
                The latest projects and news from IASO
              </h2>
            </div>
            
            <Link 
              href="/news" 
              className="group flex items-center gap-4 border border-foreground px-6 py-3 uppercase font-bold tracking-wider hover:bg-foreground hover:text-white transition-colors duration-300 whitespace-nowrap"
            >
              Discover more
              <Icons.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {news.map((item) => (
              <Link key={item.title} href={item.href} className="group block">
                <div className="aspect-[4/3] bg-muted mb-6 overflow-hidden">
                  <div className="w-full h-full bg-secondary/10 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-center gap-4 text-xs font-bold tracking-wider uppercase opacity-60 mb-4">
                  <span>{item.date}</span>
                  <div className="w-1 h-1 rounded-full bg-foreground" />
                  <span className="text-primary">{item.category}</span>
                </div>
                <h3 className="font-heading text-xl font-bold uppercase mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {item.excerpt}
                </p>
                <div className="mt-6 font-bold uppercase tracking-wider text-xs flex items-center gap-2 group-hover:text-primary transition-colors">
                  Read news
                  <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section className="py-24 md:py-32 border-t border-border">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between mb-16 gap-12">
            <div className="md:w-1/3">
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                IASO STORIES
              </span>
              <p className="text-xl md:text-2xl font-bold mb-8">
                Discover how our innovative solutions transform spaces and enhance experiences. Stories that inspire and showcase the essence of IASO in every project.
              </p>
              <Link 
                href="/stories" 
                className="group inline-flex items-center gap-4 border border-foreground px-6 py-3 uppercase font-bold tracking-wider hover:bg-foreground hover:text-white transition-colors duration-300"
              >
                All stories
                <Icons.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <div className="md:w-2/3 flex flex-col gap-12">
              {stories.map((story) => (
                <Link key={story.title} href={story.href} className="group flex flex-col sm:flex-row gap-8 items-start border-b border-border pb-12 last:border-0 last:pb-0">
                  <div className="w-full sm:w-2/5 aspect-[4/3] bg-muted overflow-hidden shrink-0">
                    <div className="w-full h-full bg-secondary/10 transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-xs font-bold tracking-wider uppercase opacity-60 mb-4">
                      <span className="text-primary">{story.category}</span>
                      <div className="w-1 h-1 rounded-full bg-foreground" />
                      <span>{story.date}</span>
                    </div>
                    <h3 className="font-heading text-2xl md:text-3xl font-bold uppercase mb-4 group-hover:text-primary transition-colors">
                      {story.title}
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-base line-clamp-3">
                      {story.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
