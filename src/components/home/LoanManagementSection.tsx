"use client";

import Link from 'next/link';
import Image from 'next/image';
import { 
  Zap, 
  ArrowRight, 
  ArrowLeft, 
  BookOpen, 
  Award, 
  Heart 
} from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  bgClass: string;
  textClass: string;
  image?: string;
  href: string;
}

const smallCaseStudies: CaseStudy[] = [
  {
    id: 'nots',
    title: 'From Campus Halls to National Platform: nots.co.zw',
    category: 'EdTech & Academics',
    bgClass: 'bg-[#1e293b]',
    textClass: 'text-white',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    href: '/case-studies/nots-co-zw',
  },
  {
    id: 'joyful',
    title: 'The Journey of Effortless Event RSVPs: joyful.co.zw',
    category: 'Events & Digital RSVP',
    bgClass: 'bg-[#fbe8e4]',
    textClass: 'text-white',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    href: '/case-studies/joyful-co-zw',
  },
  {
    id: 'unify',
    title: 'Transforming Student Housing Management: unify.co.zw',
    category: 'Student Housing & PropTech',
    bgClass: 'bg-[#e2d7c5]',
    textClass: 'text-[#1E1D28]',
    image: '/shousing.png',
    href: '/case-studies/unify-co-zw',
  },
];

export const LoanManagementSection = () => {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 bg-white font-cerebri overflow-hidden border-b border-gray-100">
      <div className="section-container max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-charcoal">
            Explore Our Case Studies
          </h2>
        </div>

        {/* ── Main Content Grid Mirroring Reference Image ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          
          {/* Left Hero Card (Featured Case Study - Side-by-side text and student image) */}
          <div className="lg:col-span-5 bg-[#eef5ee] rounded-2xl pt-6 px-6 sm:pt-7 sm:px-7 pb-0 flex flex-col justify-between relative overflow-hidden min-h-[380px] sm:min-h-[420px] md:min-h-[450px] border border-white shadow-none">
            {/* Card Top Row: Title + Arrow Nav Button */}
            <div className="flex items-start justify-between gap-3 mb-2 relative z-10">
              <h3 className="text-xl sm:text-2xl font-semibold text-charcoal tracking-tight leading-[1.2]">
                Scaling Campus Learning: <br />
                The Story of nots.co.zw
              </h3>
              <Link
                href="/case-studies/nots-co-zw"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 text-charcoal hover:bg-electric-blue hover:text-white transition-colors border border-white shadow-none"
                aria-label="View nots.co.zw case study"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Middle & Bottom Section: Text side-by-side with the student image */}
            <div className="grid grid-cols-12 gap-3 items-end mt-auto relative z-10">
              {/* Left Side: Descriptive Text */}
              <div className="col-span-6 sm:col-span-5 pb-6 sm:pb-8">
                <p className="text-[13px] sm:text-[14px] md:text-[15px] text-gray-700 leading-relaxed font-light">
                  Follow the journey of creating an intuitive university study companion offering past exams, structured revision resources, and student tools.
                </p>
              </div>

              {/* Right Side: yman.PNG ending flush at bottom right with larger scale */}
              <div className="col-span-6 sm:col-span-7 relative h-64 sm:h-76 md:h-84 flex items-end justify-end">
                <div className="relative w-full h-full">
                  <Image
                    src="/yman.PNG"
                    alt="Student with books - nots.co.zw campus learning companion"
                    fill
                    className="object-contain object-bottom scale-105 origin-bottom-right"
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 300px, 340px"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Area: Top 3 Cards Row + Immediate Bold Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            
            {/* Top Row: Small Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {smallCaseStudies.map((cs) => {
                const isJoyful = cs.id === 'joyful';
                const isNots = cs.id === 'nots';
                const hasFullBg = isJoyful || isNots;

                return (
                  <div
                    key={cs.id}
                    className={`${cs.bgClass} rounded-xl p-4 sm:p-5 flex flex-col justify-between min-h-[180px] sm:min-h-[200px] relative overflow-hidden border border-white shadow-none transition-colors duration-200 group`}
                  >
                    {/* Full background image for nots.co.zw (blue student theme) and joyful.co.zw */}
                    {hasFullBg && cs.image && (
                      <>
                        <Image
                          src={cs.image}
                          alt={cs.title}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 640px) 100vw, 33vw"
                        />
                        {isNots ? (
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/95 via-[#1e3a8a]/70 to-[#1e40af]/50 pointer-events-none" />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30 pointer-events-none" />
                        )}
                      </>
                    )}

                    {/* Title */}
                    <h4 className={`text-[14px] sm:text-[15px] font-semibold leading-snug tracking-tight mb-2 relative z-10 ${hasFullBg ? 'text-white' : 'text-charcoal'}`}>
                      {cs.title}
                    </h4>

                    {/* Visual for unify */}
                    {!hasFullBg && cs.image && (
                      cs.id === 'unify' ? (
                        <div className="relative w-full h-20 sm:h-22 my-1">
                          <Image
                            src={cs.image}
                            alt={cs.title}
                            fill
                            className="object-contain object-center scale-105"
                            sizes="180px"
                          />
                        </div>
                      ) : null
                    )}

                    {/* Bottom Arrow Button */}
                    <div className="mt-auto pt-2 flex items-center justify-end relative z-10">
                      <Link
                        href={cs.href}
                        className={`w-7 sm:w-8 h-7 sm:h-8 rounded-full flex items-center justify-center transition-colors border shadow-none shrink-0 ${
                          hasFullBg 
                            ? 'bg-white/90 text-charcoal hover:bg-electric-blue hover:text-white border-white/80' 
                            : 'bg-white text-charcoal hover:bg-electric-blue hover:text-white border-white'
                        }`}
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Seamless Narrative Block */}
            <div className="pt-1 flex flex-col gap-3">
              <p className="text-[14px] sm:text-[15px] md:text-[16px] text-gray-700 font-light leading-relaxed">
                Discover a curated showcase of success stories and insightful client case studies that illuminate the journey of innovation and engineering. From groundbreaking platforms to enterprise workflows, explore real-world solutions that inspire and deliver.
              </p>
              
              <div>
                <Link
                  href="/case-studies/enterprise-microfinance"
                  className="inline-flex items-center gap-2 font-semibold text-xs sm:text-sm text-charcoal hover:text-electric-blue border-b border-charcoal/40 hover:border-electric-blue pb-0.5 transition-colors group"
                >
                  <span>Explore In Details</span>
                  <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
