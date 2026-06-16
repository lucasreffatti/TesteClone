"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Icons } from "@/components/icons";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show horizontal navbar only after scrolling past the hero section
      setIsScrolled(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isScrolled && (
          <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed top-0 left-0 w-full z-50 bg-[#EAE6DF] py-6"
          >
            <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
              {/* Logo Horizontal */}
              <Link href="/" className="z-50 relative flex items-center text-[#1C1C1C]">
                <span className="font-heading font-bold text-3xl tracking-tighter mr-1">IASO<sup className="text-sm">®</sup></span>
                <span className="font-heading text-2xl ml-2">Better Outside</span>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-10 absolute left-1/2 transform -translate-x-1/2">
                <button 
                  onClick={() => setMegaMenuOpen(true)}
                  className="text-[11px] font-bold uppercase tracking-widest text-[#1C1C1C] hover:opacity-70 transition-opacity"
                >
                  Solutions
                </button>
                <Link href="/landmark-projects" className="text-[11px] font-bold uppercase tracking-widest text-[#1C1C1C] hover:opacity-70 transition-opacity">
                  Landmark Projects
                </Link>
                <Link href="/professional" className="text-[11px] font-bold uppercase tracking-widest text-[#1C1C1C] hover:opacity-70 transition-opacity">
                  Professional
                </Link>
                <Link href="/stories" className="text-[11px] font-bold uppercase tracking-widest text-[#1C1C1C] hover:opacity-70 transition-opacity">
                  Stories
                </Link>
              </nav>

              {/* Utilities */}
              <div className="hidden lg:flex items-center gap-6">
                <button className="text-[#1C1C1C] hover:opacity-70 transition-opacity">
                  <Icons.Phone className="w-5 h-5" />
                </button>
                <button className="text-[#1C1C1C] hover:opacity-70 transition-opacity">
                  <Icons.Search className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2 text-[11px] font-bold text-[#1C1C1C]">
                  <Icons.Globe className="w-4 h-4" />
                  <span>EN</span>
                </div>
                <Link href="/contact" className="bg-[#B87D56] text-white text-[11px] font-bold uppercase tracking-widest px-8 py-3 hover:bg-[#9c6846] transition-colors">
                  Contact Us
                </Link>
              </div>

              {/* Mobile Menu Toggle */}
              <button className="lg:hidden p-2 text-[#1C1C1C]" onClick={() => setMegaMenuOpen(true)}>
                <Icons.Menu className="w-6 h-6" />
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mega Menu Fullscreen Overlay */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#1c1c1c] z-[100] text-white overflow-y-auto"
          >
            <div className="container mx-auto px-6 lg:px-12 py-8 min-h-screen flex flex-col">
              {/* Header */}
              <div className="flex justify-between items-center mb-20 border-b border-white/20 pb-8">
                <Link href="/" className="flex items-center" onClick={() => setMegaMenuOpen(false)}>
                  <span className="font-heading font-bold text-3xl tracking-tighter mr-1">IASO<sup className="text-sm">®</sup></span>
                  <span className="font-heading text-2xl ml-2 text-white/70">Better Outside</span>
                </Link>
                <button 
                  onClick={() => setMegaMenuOpen(false)}
                  className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:text-[#B87D56] transition-colors"
                >
                  Close
                  <Icons.Close className="w-5 h-5" />
                </button>
              </div>

              {/* Menu Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 flex-grow">
                {/* Column 1 */}
                <div className="flex flex-col gap-6">
                  <h3 className="text-white/50 text-[11px] font-bold uppercase tracking-widest mb-4">Solutions</h3>
                  <Link href="/solutions/parasols" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Parasols</Link>
                  <Link href="/solutions/pergolas" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Pergolas</Link>
                  <Link href="/solutions/awnings" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Awnings</Link>
                  <Link href="/solutions/customisation" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Customisation</Link>
                </div>
                
                {/* Column 2 */}
                <div className="flex flex-col gap-6 pt-10">
                  <Link href="/solutions/textile-architecture" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Textile Architecture</Link>
                  <Link href="/solutions/pools" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Pools</Link>
                  <Link href="/solutions/advertising" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Advertising</Link>
                  <Link href="/solutions/inflatable" className="font-heading text-3xl hover:text-[#B87D56] transition-colors">Inflatable Air Beam</Link>
                </div>

                {/* Column 3 - Main Links */}
                <div className="flex flex-col gap-6 lg:border-l border-white/20 lg:pl-12">
                  <Link href="/company" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#B87D56] transition-colors">Company</Link>
                  <Link href="/landmark-projects" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#B87D56] transition-colors">Landmark Projects</Link>
                  <Link href="/professional" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#B87D56] transition-colors">Professional</Link>
                  <Link href="/stories" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#B87D56] transition-colors">Stories</Link>
                  <Link href="/contact" className="text-[11px] font-bold uppercase tracking-widest text-[#B87D56] mt-8">Contact Us</Link>
                </div>

                {/* Column 4 - Image Preview Placeholder */}
                <div className="hidden lg:block bg-white/5 relative overflow-hidden group h-full">
                   <div className="absolute inset-0 bg-[#1c1c1c]/50 group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute inset-0 flex items-center justify-center font-heading text-2xl text-white/30">
                     Visual Preview
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
