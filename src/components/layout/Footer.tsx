"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

// Data arrays
const servicesEngineering = [
  { name: 'Web Development', path: '/services' },
  { name: 'Mobile Applications', path: '/services' },
  { name: 'API Development', path: '/services' },
  { name: 'Custom Software', path: '/services' }
];

const servicesAdvisory = [
  'Digital Transformation',
  'IT Strategy',
  'Technical Feasibility Study',
  'UX/UI Consulting'
];

const servicesData = [
  'Business Intelligence',
  'Data Analytics',
  'Data Engineering',
  'Predictive Modeling'
];

const servicesOptimisation = [
  'ERP Solutions',
  'Workflow Automation',
  'Software Audit',
  'Quality Assurance'
];

const caseStudiesLinks = [
  { name: 'nots.co.zw: EdTech Platform', path: '/case-studies/nots-co-zw' },
  { name: 'joyful.co.zw: Event RSVPs', path: '/case-studies/joyful-co-zw' },
  { name: 'unify.co.zw: Student Housing', path: '/case-studies/unify-co-zw' },
  { name: 'Enterprise Lending System', path: '/case-studies/enterprise-microfinance' }
];

const expertiseLinks = [
  { name: 'Frontend Development', path: '/expertise/frontend-development' },
  { name: 'Backend Systems', path: '/expertise/backend-systems' },
  { name: 'Mobile Native iOS & Android', path: '/expertise/mobile-native-ios-android' },
  { name: 'Loan Management System', path: '/expertise/loan-management-system' },
  { name: 'ERP Solutions', path: '/expertise/erp-solutions' },
];

const industriesLinks = [
  { name: 'Fintech', path: '/industries/fintech' },
  { name: 'Energy', path: '/industries/energy' },
  { name: 'Food', path: '/industries/food' },
  { name: 'Healthcare', path: '/industries/healthcare' },
  { name: 'Real Estate', path: '/industries/real-estate' },
];

const companyLinks = [
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Contact us', path: '/contact' }
];

const MobileFooterSection = ({ title, children }: { title: string, children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-5 text-left text-xl font-light text-white"
      >
        {title}
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`w-4 h-4 transition-transform duration-300 text-white/30 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-6 space-y-3">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-[#101828] text-white/75 font-cerebri font-light">
      <div className="section-container pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-x-8 gap-y-12">
          
          {/* Column 1: Brand / Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-10">
              <span className="text-3xl font-semibold text-white">
                axox
              </span>
            </Link>
            
            <div className="mb-8">
              <p className="text-[13px] font-light text-white/75 mb-2">
                Harare, Zimbabwe
              </p>
              <a href="tel:+263780755864" className="text-[13px] text-white/85 font-normal hover:text-white transition-colors">
                +263 78 075 5864
              </a>
            </div>
          </div>

          {/* Column 2 & 3: Services & Case Studies (Spans 2 columns) */}
          <div className="hidden lg:grid lg:col-span-2 grid-cols-2 gap-8">
            <div>
              <h3 className="text-[26px] font-light mb-8 text-white/95">Services</h3>
              <div className="mb-10">
                <h4 className="text-[13px] mb-4 text-white/55 font-normal tracking-normal">Engineering</h4>
                <ul className="space-y-3">
                  {servicesEngineering.map(service => (
                    <li key={service.name}><Link href={service.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{service.name}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Case Studies */}
            <div>
              <h3 className="text-[26px] font-light mb-8 text-white/95">Case Studies</h3>
              <div className="mb-10">
                <h4 className="text-[13px] mb-4 text-white/55 font-normal tracking-normal">Featured Work</h4>
                <ul className="space-y-3">
                  {caseStudiesLinks.map(cs => (
                    <li key={cs.name}>
                      <Link href={cs.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">
                        {cs.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 4: Expertise */}
          <div className="hidden lg:block lg:col-span-1">
            <h3 className="text-[26px] font-light mb-8 text-white/95">Expertise</h3>
            <ul className="space-y-3 mt-14">
              {expertiseLinks.map(link => (
                <li key={link.name}><Link href={link.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Column 5: Industries */}
          <div className="hidden lg:block lg:col-span-1">
            <h3 className="text-[26px] font-light mb-8 text-white/95">Industries</h3>
            <ul className="space-y-3 mt-14">
              {industriesLinks.map(link => (
                <li key={link.name}><Link href={link.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Column 6: Company */}
          <div className="hidden lg:block lg:col-span-1">
            <h3 className="text-[26px] font-light mb-8 text-white/95">Company</h3>
            <ul className="space-y-3 mt-14">
              {companyLinks.map(link => (
                <li key={link.name}><Link href={link.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Mobile Accordions (Hidden on Desktop) */}
          <div className="lg:hidden col-span-1 space-y-2 mt-8 border-t border-white/10 pt-4">
            <MobileFooterSection title="Services">
              <div className="pl-4 space-y-3">
                <ul className="space-y-3">
                  {servicesEngineering.map(service => (
                    <li key={service.name}><Link href={service.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{service.name}</Link></li>
                  ))}
                </ul>
              </div>
            </MobileFooterSection>

            <MobileFooterSection title="Case Studies">
              <ul className="space-y-3 pl-4">
                {caseStudiesLinks.map(cs => (
                  <li key={cs.name}>
                    <Link href={cs.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">
                      {cs.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </MobileFooterSection>

            <MobileFooterSection title="Expertise">
               <ul className="space-y-3 pl-4">
                   {expertiseLinks.map(link => <li key={link.name}><Link href={link.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{link.name}</Link></li>)}
               </ul>
            </MobileFooterSection>

            <MobileFooterSection title="Industries">
               <ul className="space-y-3 pl-4">
                   {industriesLinks.map(link => <li key={link.name}><Link href={link.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{link.name}</Link></li>)}
               </ul>
            </MobileFooterSection>

            <MobileFooterSection title="Company">
               <ul className="space-y-3 pl-4">
                   {companyLinks.map(link => <li key={link.name}><Link href={link.path} className="text-[13px] font-light text-white/75 hover:text-white transition-colors">{link.name}</Link></li>)}
               </ul>
            </MobileFooterSection>
            
          </div>
          
        </div>
      </div>
    </footer>
  );
};
