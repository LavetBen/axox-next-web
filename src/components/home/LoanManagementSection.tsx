"use client";

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

interface CaseStudyCardItem {
  number: string;
  id: string;
  stripTitle: string;
  title: string;
  description: string;
  image: string;
  imageMode: 'cover' | 'cutout';
  href: string;
  overlayClass?: string;
}

const caseStudiesList: CaseStudyCardItem[] = [
  {
    number: '01',
    id: 'nots-story',
    stripTitle: 'Scaling Campus Learning: nots.co.zw',
    title: 'Scaling Campus Learning: The Story of nots.co.zw',
    description:
      'Follow the journey of creating an intuitive university study companion offering past exams, structured revision resources, and student tools.',
    image: '/yman.PNG',
    imageMode: 'cutout',
    href: '/case-studies/nots-co-zw',
  },
  {
    number: '02',
    id: 'nots-campus',
    stripTitle: 'From Campus Halls: nots.co.zw',
    title: 'From Campus Halls to National Platform: nots.co.zw',
    description:
      'Architecting a fast, low-bandwidth digital revision repository serving over 15,000 university students across campuses nationwide.',
    image: '/nots.jpg',
    imageMode: 'cover',
    overlayClass:
      'bg-gradient-to-r from-[#101828]/95 via-[#101828]/80 to-[#1e3a8a]/55',
    href: '/case-studies/nots-co-zw',
  },
  {
    number: '03',
    id: 'joyful',
    stripTitle: 'Effortless Event RSVPs: joyful.co.zw',
    title: 'The Journey of Effortless Event RSVPs: joyful.co.zw',
    description:
      'Eliminating event registration headaches with bespoke digital invitations, WhatsApp confirmations, and real-time QR gate verification.',
    image: '/joyful.jpg',
    imageMode: 'cover',
    overlayClass:
      'bg-gradient-to-r from-[#101828]/95 via-[#101828]/75 to-black/35',
    href: '/case-studies/joyful-co-zw',
  },
  {
    number: '04',
    id: 'unify',
    stripTitle: 'Student Housing: unify.co.zw',
    title: 'Transforming Student Housing Management: unify.co.zw',
    description:
      'Connecting students with verified university accommodation, digital lease workflows, and transparent landlord management.',
    image: '/shousing.png',
    imageMode: 'cutout',
    href: '/case-studies/unify-co-zw',
  },
  {
    number: '05',
    id: 'enterprise-microfinance',
    stripTitle: 'Enterprise Microfinance',
    title: 'Modernizing Lending Workflows for Enterprise Microfinance',
    description:
      'High-throughput loan origination, automated underwriting, and real-time portfolio monitoring engineered for financial scale.',
    image: '/loan.jpg',
    imageMode: 'cover',
    overlayClass:
      'bg-gradient-to-r from-[#101828]/95 via-[#101828]/80 to-[#2563EB]/35',
    href: '/case-studies/enterprise-microfinance',
  },
];

function CaseStudyBackdrop({
  item,
  mobile = false,
}: {
  item: CaseStudyCardItem;
  mobile?: boolean;
}) {
  if (item.imageMode === 'cover') {
    return (
      <>
        <motion.div
          initial={mobile ? { opacity: 0.85 } : { scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority={!mobile}
            className="object-cover object-center"
            sizes={mobile ? '100vw' : '(max-width: 1280px) 60vw, 720px'}
          />
        </motion.div>
        <div
          className={`absolute inset-0 pointer-events-none ${
            item.overlayClass ||
            'bg-gradient-to-r from-[#101828]/95 via-[#101828]/75 to-black/40'
          }`}
        />
      </>
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_55%,rgba(37,99,235,0.28),transparent_62%)] pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, x: 20, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className={
          mobile
            ? 'absolute right-0 bottom-0 w-36 sm:w-48 h-40 sm:h-48 pointer-events-none opacity-85'
            : 'absolute right-2 bottom-0 top-6 w-[44%] pointer-events-none'
        }
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          priority={!mobile}
          className={
            item.id === 'unify'
              ? 'object-contain object-right'
              : 'object-contain object-right-bottom'
          }
          sizes={mobile ? '200px' : '400px'}
        />
      </motion.div>
      <div
        className={`absolute inset-0 bg-gradient-to-r from-[#101828] via-[#101828]/85 to-transparent pointer-events-none ${
          mobile ? 'w-[78%]' : 'w-[65%]'
        }`}
      />
    </>
  );
}

export const LoanManagementSection = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Track vertical scroll progress while section is pinned below the 72px Navbar
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72px', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIdx = Math.min(
      caseStudiesList.length - 1,
      Math.max(0, Math.floor(latest * caseStudiesList.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const scrollToIndex = (idx: number) => {
    setActiveIndex(idx);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const navbarOffset = 72;
    const totalScrollable =
      containerRef.current.offsetHeight - window.innerHeight + navbarOffset;
    if (totalScrollable <= 0) return;

    const targetProgress = (idx + 0.5) / caseStudiesList.length;
    const targetY = containerTop - navbarOffset + targetProgress * totalScrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeItem = caseStudiesList[activeIndex];

  return (
    <section
      ref={containerRef}
      className="relative h-[320vh] md:h-[360vh] bg-white font-cerebri border-b border-gray-100 overflow-x-clip"
    >
      {/* Sticky Viewport Stage pinned directly under the 72px Navbar */}
      <div className="sticky top-[72px] min-h-[calc(100vh-72px)] flex flex-col justify-center py-6 sm:py-8 md:py-10">
        <div className="section-container max-w-7xl mx-auto px-4 sm:px-6 w-full">
          {/* Top Two-Column Editorial Header (No top pill badges per AGENTS.md) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-10 items-end mb-5 sm:mb-8">
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-light tracking-tight text-charcoal leading-[1.12]">
                Explore Our Case Studies
              </h2>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-2 sm:gap-3">
              <p className="text-[13px] sm:text-[15px] text-gray-600 font-light leading-relaxed line-clamp-3 sm:line-clamp-none">
                Discover a curated showcase of success stories and insightful
                client case studies that illuminate the journey of innovation
                and engineering. From groundbreaking platforms to enterprise
                workflows, explore real-world solutions that inspire and
                deliver.
              </p>
              <div className="flex items-center justify-between gap-4">
                <Link
                  href="/case-studies/enterprise-microfinance"
                  className="inline-flex items-center gap-2 font-medium text-xs sm:text-sm text-charcoal hover:text-electric-blue border-b border-charcoal/30 hover:border-electric-blue pb-0.5 transition-colors group"
                >
                  <span>Explore In Details</span>
                  <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <span className="text-xs font-mono text-gray-400">
                  {activeItem.number} / 0{caseStudiesList.length}
                </span>
              </div>
            </div>
          </div>

          {/* ── Desktop Expanding Horizontal Accordion (lg and up) ── */}
          <div className="hidden lg:flex flex-row gap-3.5 h-[400px] xl:h-[440px] w-full items-stretch">
            {caseStudiesList.map((item, idx) => {
              const isActive = idx === activeIndex;

              return (
                <motion.div
                  key={item.id}
                  layout
                  onClick={() => {
                    if (isActive) {
                      router.push(item.href);
                    } else {
                      scrollToIndex(idx);
                    }
                  }}
                  transition={{
                    layout: { type: 'spring', stiffness: 260, damping: 28 },
                  }}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer select-none transition-colors duration-300 ${
                    isActive
                      ? 'flex-[4.8] bg-[#101828] border border-gray-800 shadow-2xl'
                      : 'w-[84px] xl:w-[94px] shrink-0 bg-[#F4F3F6] hover:bg-[#EAE8EE] border border-gray-200/70'
                  }`}
                >
                  {isActive ? (
                    <div className="relative w-full h-full flex flex-col justify-between p-8 xl:p-10">
                      <CaseStudyBackdrop item={item} />

                      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-[62%]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                          >
                            <h3 className="text-2xl xl:text-3xl font-semibold text-white tracking-tight leading-[1.2] mb-4">
                              {item.title}
                            </h3>
                            <p className="text-sm xl:text-[15px] text-white/80 font-light leading-relaxed max-w-md">
                              {item.description}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className="relative z-10 flex items-center justify-between pt-4">
                        <div className="w-12 h-12 rounded-full bg-white text-charcoal font-medium text-sm flex items-center justify-center shadow-md">
                          {item.number}
                        </div>

                        <Link
                          href={item.href}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open case study: ${item.title}`}
                          className="w-12 h-12 rounded-full bg-electric-blue hover:bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-200 group/btn"
                        >
                          <ArrowUpRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-between py-6 px-2">
                      <div className="flex-1 flex items-center justify-center overflow-hidden">
                        <span
                          className="text-[14px] font-medium text-charcoal tracking-tight whitespace-nowrap"
                          style={{
                            writingMode: 'vertical-rl',
                            transform: 'rotate(180deg)',
                          }}
                        >
                          {item.stripTitle}
                        </span>
                      </div>

                      <div className="w-11 h-11 rounded-full bg-[#E2E0E5] text-charcoal font-medium text-sm flex items-center justify-center shrink-0 transition-colors">
                        {item.number}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* ── Mobile & Tablet Scroll Showcase (< lg) ── */}
          <div className="flex lg:hidden flex-col gap-3">
            <div
              onClick={() => router.push(activeItem.href)}
              className="relative rounded-2xl overflow-hidden bg-[#101828] border border-gray-800 shadow-xl min-h-[260px] sm:min-h-[300px] cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="relative p-5 sm:p-6 min-h-[260px] sm:min-h-[300px] flex flex-col justify-between"
                >
                  <CaseStudyBackdrop item={activeItem} mobile />

                  <div className="relative z-10 max-w-[82%] sm:max-w-[70%] pt-1">
                    <h3 className="text-lg sm:text-2xl font-semibold text-white tracking-tight leading-snug mb-2.5">
                      {activeItem.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                      {activeItem.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between pt-5 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-white text-charcoal font-medium text-xs flex items-center justify-center shadow-md">
                      {activeItem.number}
                    </div>

                    <Link
                      href={activeItem.href}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open case study: ${activeItem.title}`}
                      className="w-10 h-10 rounded-full bg-electric-blue hover:bg-blue-600 text-white flex items-center justify-center shadow-lg transition-transform active:scale-95"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Compact Stepper Pills for Mobile */}
            <div className="grid grid-cols-5 gap-2">
              {caseStudiesList.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToIndex(idx)}
                    aria-label={`Jump to case study ${item.number}: ${item.stripTitle}`}
                    className={`py-2 rounded-xl text-xs font-medium transition-all duration-200 border ${
                      isActive
                        ? 'bg-charcoal text-white border-charcoal shadow-sm'
                        : 'bg-[#F4F3F6] text-gray-600 border-gray-200/70 hover:bg-gray-200/70'
                    }`}
                  >
                    {item.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Continuous Scroll Progress Bar */}
          <div className="mt-5 sm:mt-6 h-[2px] w-full bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-electric-blue origin-left"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
