"use client";

import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowLeft, 
  ArrowUpRight, 
  Check, 
  Building2, 
  Layers, 
  Cpu, 
  Sparkles, 
  TrendingUp, 
  Calendar,
  Share2
} from 'lucide-react';
import { CaseStudyItem, caseStudiesData } from '@/data/caseStudies';
import { CTASection } from '@/components/home/CTASection';

interface SingleCaseStudyClientProps {
  caseStudy: CaseStudyItem;
}

export function SingleCaseStudyClient({ caseStudy }: SingleCaseStudyClientProps) {
  // Find other case studies for recommendation at bottom
  const otherStudies = caseStudiesData.filter((cs) => cs.slug !== caseStudy.slug).slice(0, 3);

  return (
    <div className="bg-white font-cerebri selection:bg-electric-blue/20">
      
      {/* ── Editorial Hero & Key Metrics Header (Calibrated for 100vh First Fold) ── */}
      <section className="relative min-h-[calc(100vh-72px)] mt-[72px] flex flex-col justify-between bg-[#101828] text-white border-b border-white/10 overflow-hidden">
        
        {/* Main Hero Header Content */}
        <div className="section-container flex-1 flex flex-col justify-center py-10 sm:py-12 md:py-16">
          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-light tracking-tight text-white leading-[1.12] mb-4 sm:mb-6">
              {caseStudy.title}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-3xl mb-6 sm:mb-8">
              {caseStudy.subtitle}
            </p>

            {/* Quick Meta Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4 sm:pt-6 border-t border-white/10 text-xs sm:text-sm text-white/70">
              <div>
                <span className="text-white/40 block text-[11px] font-mono tracking-wider mb-1">Client</span>
                <span className="font-semibold text-white">{caseStudy.client}</span>
              </div>
              <div className="h-6 w-px bg-white/10" />
              <div>
                <span className="text-white/40 block text-[11px] font-mono tracking-wider mb-1">Sector</span>
                <span className="font-semibold text-white capitalize">{caseStudy.category}</span>
              </div>
              {caseStudy.liveUrl && (
                <>
                  <div className="h-6 w-px bg-white/10" />
                  <div>
                    <span className="text-white/40 block text-[11px] font-mono tracking-wider mb-1">Live Product</span>
                    <a
                      href={caseStudy.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-electric-blue hover:text-blue-400 transition-colors"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </>
              )}
            </div>

          </div>
        </div>

        {/* ── Key Impact Metrics Strip (Anchored cleanly at the bottom of the 100vh hero) ── */}
        <div className="bg-charcoal/90 backdrop-blur-sm text-white py-6 sm:py-8 border-t border-white/10">
          <div className="section-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {caseStudy.impactMetrics.map((metric, i) => (
                <div key={i} className="border-l border-white/20 pl-4 py-1">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-1">
                    {metric.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/60 font-mono tracking-wide">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* ── Deep Dive Content Section ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Narrative (Left 8 Cols) */}
            <div className="lg:col-span-8 flex flex-col gap-14">
              
              {/* Executive Overview */}
              <div>
                <h3 className="text-2xl sm:text-3xl font-light text-charcoal tracking-tight leading-snug mb-5">
                  The Vision & Context
                </h3>
                <p className="text-base sm:text-lg text-gray-700 font-light leading-relaxed">
                  {caseStudy.overview}
                </p>
              </div>

              {/* The Challenge */}
              <div className="p-8 rounded-xl bg-[#fdf5f5] border border-red-100">
                <h3 className="text-2xl font-light text-charcoal tracking-tight leading-snug mb-4">
                  Bottlenecks, Friction & Scale Roadblocks
                </h3>
                <p className="text-base text-gray-800 font-light leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>

              {/* The Engineering Solution */}
              <div className="p-8 rounded-xl bg-[#f0fdf4] border border-emerald-100">
                <h3 className="text-2xl font-light text-charcoal tracking-tight leading-snug mb-4">
                  High-Velocity Architecture & Execution
                </h3>
                <p className="text-base text-gray-800 font-light leading-relaxed mb-6">
                  {caseStudy.solution}
                </p>

                {/* Key Built Features Checklist */}
                {caseStudy.features && caseStudy.features.length > 0 && (
                  <div className="pt-4 border-t border-emerald-200/60">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-800 mb-4 font-semibold">
                      Key Capabilities Delivered
                    </h4>
                    <ul className="space-y-3">
                      {caseStudy.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                          <span className="text-sm text-gray-700 leading-relaxed font-normal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Architecture & Engineering Highlights */}
              {caseStudy.architectureHighlights && caseStudy.architectureHighlights.length > 0 && (
                <div>
                  <h3 className="text-2xl sm:text-3xl font-light text-charcoal tracking-tight leading-snug mb-6">
                    Architecture & Stack Details
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {caseStudy.architectureHighlights.map((arch, idx) => (
                      <div key={idx} className="p-6 rounded-xl border border-gray-200 bg-white hover:border-gray-300 transition-colors">
                        <h4 className="text-base font-semibold text-charcoal mb-2 flex items-center gap-2">
                          <Cpu className="w-4 h-4 text-electric-blue" />
                          <span>{arch.title}</span>
                        </h4>
                        <p className="text-sm text-gray-600 font-light leading-relaxed">
                          {arch.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quote / Testimonial if present */}
              {caseStudy.quote && (
                <div className="p-8 rounded-xl bg-gray-50 border-l-4 border-electric-blue">
                  <p className="text-lg text-charcoal italic font-light leading-relaxed mb-4">
                    “{caseStudy.quote.text}”
                  </p>
                  <div>
                    <span className="font-semibold text-sm text-charcoal block">{caseStudy.quote.author}</span>
                    <span className="text-xs text-gray-500 font-mono">{caseStudy.quote.role}</span>
                  </div>
                </div>
              )}

            </div>

            {/* Sidebar (Right 4 Cols) */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 flex flex-col gap-6">
                
                {/* Tech Stack Card */}
                <div className="p-6 rounded-xl border border-gray-200 bg-gray-50/50">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-charcoal font-bold mb-4 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-gray-600" />
                    <span>Technology Stack</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {caseStudy.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-white border border-gray-200 text-charcoal rounded-md text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Inquiries Card */}
                <div className="p-6 rounded-xl bg-charcoal text-white">
                  <h3 className="text-lg font-semibold mb-2">Build something similar?</h3>
                  <p className="text-xs text-white/70 font-light leading-relaxed mb-5">
                    Our team specializes in high-velocity software engineering, scalable web platforms, and custom operational software.
                  </p>
                  <Link
                    href="/quote"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-electric-blue text-white text-xs font-semibold hover:bg-blue-600 transition-colors shadow-md"
                  >
                    <span>Request a Build Estimate</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Share / Back */}
                <div className="pt-2 flex items-center justify-between text-xs text-gray-500 font-mono">
                  <Link href="/" className="hover:text-charcoal transition-colors">
                    ← Back to All Case Studies
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── More Case Studies Recommendation ── */}
      {otherStudies.length > 0 && (
        <section className="py-16 bg-[#fafafa] border-t border-gray-200">
          <div className="section-container">
            <h4 className="text-2xl sm:text-3xl font-light text-charcoal tracking-tight mb-8">
              Explore Other Case Studies
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherStudies.map((study) => (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  className="p-6 rounded-xl bg-white border border-gray-200 hover:border-charcoal transition-all group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block mb-2">
                      {study.badge}
                    </span>
                    <h5 className="text-base font-semibold text-charcoal group-hover:text-electric-blue transition-colors leading-snug mb-3">
                      {study.title}
                    </h5>
                    <p className="text-xs text-gray-600 font-light leading-relaxed line-clamp-2">
                      {study.subtitle}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-charcoal group-hover:text-electric-blue">
                    <span>Read Story</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Banner ── */}
      <CTASection />

    </div>
  );
}
