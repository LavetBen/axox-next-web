"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="relative py-8 sm:py-12 md:py-14 bg-white overflow-hidden font-cerebri">
      <div className="section-container max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Main Cinematic Banner Card */}
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden min-h-[360px] sm:min-h-[400px] md:min-h-[440px] flex items-center justify-center shadow-xl border border-gray-200">
          
          {/* Background Image using public /cta.jpg */}
          <Image
            src="/cta.jpg"
            alt="Talk to Us"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1400px) 100vw, 1400px"
          />

          {/* Controlled dark gradient overlay allowing the image details to shine through with high contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/30 pointer-events-none" />

          {/* ── Floating Capsule Belt Across Center (Mobile-First Responsive) ── */}
          <div className="relative z-10 w-full flex items-center justify-center px-4 py-8 sm:py-12 pointer-events-none">
            <div className="flex items-center justify-center gap-2 sm:gap-3.5 md:gap-5 w-full max-w-5xl">
              
              {/* Capsule 1: Periwinkle / Slate Tint (Desktop only) */}
              <div className="hidden lg:flex w-20 xl:w-28 h-14 sm:h-18 xl:h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg shrink-0" />

              {/* Capsule 2: Electric Cobalt Blue Checkmark Capsule */}
              <div className="flex items-center justify-center w-14 sm:w-24 md:w-32 xl:w-36 h-12 sm:h-16 md:h-18 xl:h-20 rounded-full bg-electric-blue text-white shadow-2xl shrink-0 transition-transform duration-300 hover:scale-105 pointer-events-auto border border-blue-400/40">
                <Check className="w-5 sm:w-8 md:w-9 h-5 sm:h-8 md:h-9 text-white stroke-[3]" />
              </div>

              {/* Center Text Capsule */}
              <div className="relative px-6 sm:px-10 md:px-14 xl:px-16 py-3 sm:py-4 md:py-5 rounded-full bg-charcoal/85 backdrop-blur-md border border-white/30 shadow-2xl shrink-0 text-center pointer-events-auto">
                <h2 className="text-xl sm:text-3xl md:text-4xl xl:text-5xl font-light tracking-tight text-white leading-[1.12] whitespace-nowrap">
                  Talk to <span className="font-bold text-white">Us</span>
                </h2>
              </div>

              {/* Capsule 3: Pure White / Electric Blue Checkmark Capsule */}
              <div className="flex items-center justify-center w-14 sm:w-24 md:w-32 xl:w-36 h-12 sm:h-16 md:h-18 xl:h-20 rounded-full bg-white text-electric-blue shadow-2xl shrink-0 transition-transform duration-300 hover:scale-105 pointer-events-auto border border-white">
                <Check className="w-5 sm:w-8 md:w-9 h-5 sm:h-8 md:h-9 text-electric-blue stroke-[3]" />
              </div>

              {/* Capsule 4: Translucent White Tint (Desktop only) */}
              <div className="hidden lg:flex w-20 xl:w-28 h-14 sm:h-18 xl:h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg shrink-0" />

            </div>
          </div>

          {/* Bottom Action Bar - Side-by-side across all screen sizes */}
          <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-0 right-0 z-20 flex flex-row items-center justify-center gap-2 sm:gap-3.5 px-3 sm:px-6">
            <Link
              href="/quote"
              className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2.5 sm:py-3 rounded-full bg-electric-blue hover:bg-blue-600 text-white text-xs sm:text-sm md:text-base font-medium tracking-normal transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 group border border-blue-400/30 text-center"
            >
              <span className="sm:hidden">Start Project</span>
              <span className="hidden sm:inline">Start Your Project</span>
              <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 transition-transform group-hover:translate-x-1 shrink-0" />
            </Link>
            <Link
              href="/contact"
              className="whitespace-nowrap inline-flex items-center justify-center px-4 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs sm:text-sm md:text-base font-medium tracking-normal border border-white/40 hover:border-white transition-all duration-300 hover:scale-105 text-center"
            >
              <span className="sm:hidden">Book a Call</span>
              <span className="hidden sm:inline">Schedule a Discovery Call</span>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
};
