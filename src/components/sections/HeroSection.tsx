"use client";

import { useRef } from "react";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { motion, useScroll, useTransform } from "framer-motion";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["0vw", "-50vw"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["0vw", "50vw"]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={containerRef} className="relative w-full h-[100dvh] overflow-hidden bg-black">

      {/* Background Video - FULL SCREEN (100vw) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/30 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
          poster="https://i.vimeocdn.com/video/1992958588-1a844867f97ceca7978053f08d2ad9dcd6641397a0140df1a8bb32586c743132-d?mw=1920&q=85"
        >
          <source src="https://player.vimeo.com/progressive_redirect/playback/1065448027/rendition/1080p/file.mp4?loc=external" type="video/mp4" />
        </video>
      </div>

      {/* FULL SCREEN OVERLAY CONTENT */}
      <div className="relative z-10 flex flex-col md:flex-row w-full h-full pointer-events-none">

        {/* LEFT PANEL (Navigation) */}
        <div className="hidden md:flex w-full md:w-auto flex-1 flex-col justify-between py-10 px-8 md:py-16 md:px-10 pointer-events-auto">
          <div className="relative z-10 mt-4">
            {/* Logo */}
            <Link href="/">
              <h1 className="text-white text-7xl font-bold tracking-tighter flex items-start">
                IASO<sup className="text-2xl mt-4 ml-1">®</sup>
              </h1>
            </Link>
          </div>

          <nav className="relative z-10 flex flex-col gap-6 text-white text-base font-bold uppercase tracking-widest mb-12">
            <Link href="#solutions" className="hover:text-white/70 transition-colors">Solutions</Link>
            <Link href="#landmark-projects" className="hover:text-white/70 transition-colors">Landmark Projects</Link>
            <Link href="#professional" className="hover:text-white/70 transition-colors">Professional</Link>
            <Link href="#stories" className="hover:text-white/70 transition-colors">Stories</Link>
          </nav>
        </div>

        {/* RIGHT PANEL (Utilities & Paragraph) */}
        <div className="w-full md:flex-1 h-full relative z-10 flex flex-col justify-between py-10 px-8 md:px-20 pointer-events-auto">

          {/* TOP RIGHT UTILITIES */}
          <div className="flex justify-between md:justify-end items-center gap-6 w-full">
            {/* Mobile Header (only visible on mobile) */}
            <div className="md:hidden text-white flex items-center justify-between w-full mt-2">
              <button className="text-white">
                <Icons.Menu className="w-8 h-8" />
              </button>
              <h1 className="text-white text-4xl font-bold tracking-tighter flex items-start">
                IASO<sup className="text-sm mt-1 ml-1">®</sup>
              </h1>
              <div className="flex gap-4">
                <Icons.Phone className="w-5 h-5" />
                <Icons.Search className="w-5 h-5" />
              </div>
            </div>

            {/* Desktop Header */}
            <div className="hidden md:flex items-center gap-6">
              <button className="text-white hover:text-white/70 transition-opacity"><Icons.Phone className="w-4 h-4" /></button>
              <button className="text-white hover:text-white/70 transition-opacity"><Icons.Search className="w-4 h-4" /></button>
              <div className="flex items-center gap-2 text-white text-base font-bold uppercase tracking-widest"><Icons.Globe className="w-4 h-4" /><span>EN</span></div>
              <Link href="/contact" className="bg-[#B87D56] text-white text-base font-bold uppercase tracking-widest px-8 py-4 hover:bg-[#9c6846] transition-colors pointer-events-auto">
                Contact Us
              </Link>
            </div>
          </div>

          {/* BOTTOM RIGHT PARAGRAPH */}
          <div className="flex justify-center md:justify-end w-full pb-8 md:pb-0 mt-auto">
            <p className="text-white md:text-white/90 text-[14px] md:text-[16px] max-w-[28rem] font-medium leading-relaxed text-center md:text-left drop-shadow-md md:drop-shadow-none">
              We design custom outdoor solutions that are elegant, functional, and efficient. We create unique and versatile spaces where people can enjoy and have memorable experiences.
            </p>
          </div>

        </div>
      </div>

      {/* ABSOLUTE CENTERED TITLE WITH SPLIT PARALLAX */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
        <h2 className="font-heading text-7xl md:text-[90px] lg:text-[140px] text-white text-center leading-none drop-shadow-lg flex gap-4 md:gap-8">
          <motion.span
            style={{ x: xLeft, y, opacity }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-block"
          >
            Better
          </motion.span>
          <motion.span
            style={{ x: xRight, y, opacity }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-block"
          >
            Outside
          </motion.span>
        </h2>
      </div>

    </div>
  );
}
