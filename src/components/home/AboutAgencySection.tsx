"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export const AboutAgencySection = () => {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 bg-white font-cerebri overflow-hidden border-b border-gray-100">
      <div className="section-container">
        
        {/* Section Header with Aligned Arrow Chevrons */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center text-charcoal">
              <ChevronLeft className="w-6 sm:w-8 md:w-9 h-6 sm:h-8 md:h-9 stroke-[2.5] -mr-1.5 sm:-mr-2 text-charcoal" />
              <ChevronRight className="w-6 sm:w-8 md:w-9 h-6 sm:h-8 md:h-9 stroke-[2.5] text-charcoal" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-charcoal tracking-tight leading-none">
              About Our Agency
            </h2>
          </div>
        </div>

        {/* Main Agency Feature Card */}
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#1E1D28] text-white p-6 sm:p-8 md:p-12 shadow-xl border border-gray-800 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column (7 cols on lg) */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-white tracking-tight mb-6">
                  Understanding our company&apos;s vision & engineering depth
                </h3>

                <ul className="space-y-4 text-white/80 font-light text-sm sm:text-base leading-relaxed mb-8">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-blue mt-2 shrink-0" />
                    <span>
                      Axox is a custom software engineering and digital transformation consultancy partnering with forward-thinking enterprises, microfinances, and high-growth startups.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-blue mt-2 shrink-0" />
                    <span>
                      We architect resilient backend systems, intuitive web and mobile companions, and mission-critical automation tools engineered for scale and security.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-blue mt-2 shrink-0" />
                    <span>
                      From campus edtech platforms to automated credit risk architectures, we combine commercial intuition with world-class engineering execution.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Bottom Row: Learn More Button */}
              <div className="pt-6 border-t border-white/10 mt-auto">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-electric-blue hover:bg-blue-600 text-white text-xs sm:text-sm font-medium tracking-normal transition-all duration-300 shadow-lg hover:shadow-electric-blue/20 hover:scale-105 group"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </div>

            {/* Right Visual Column (5 cols on lg) */}
            <div className="lg:col-span-5 relative w-full h-64 sm:h-80 md:h-96 rounded-xl md:rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="/company.jpg"
                alt="High-level business meeting in modern office - Axox engineering and consulting"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
