export interface CaseStudyItem {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  client: string;
  liveUrl?: string;
  category: 'edtech' | 'events' | 'proptech' | 'fintech';
  badge: string;
  heroImage: string;
  overview: string;
  challenge: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  technologies: string[];
  features?: string[];
  architectureHighlights?: { title: string; desc: string }[];
  quote?: { text: string; author: string; role: string };
}

export const caseStudiesData: CaseStudyItem[] = [
  {
    slug: 'nots-co-zw',
    id: 'nots-edtech',
    title: 'Scaling Campus Learning: The Story of nots.co.zw',
    subtitle: 'From fragmented lecture notes to Zimbabwe’s premier higher-education study companion.',
    client: 'nots.co.zw',
    liveUrl: 'https://nots.co.zw',
    category: 'edtech',
    badge: 'EdTech Platform',
    heroImage: '/yman.PNG',
    overview: 'nots.co.zw was built to bridge the resource gap for university students by centralizing past examination papers, peer-reviewed study notes, and curriculum revision materials into an ultra-fast, mobile-first web application.',
    challenge: 'University students across campuses frequently struggled with outdated, fragmented physical archives, slow legacy university portals, and unpredictable mobile data costs that made continuous online studying prohibitive.',
    solution: 'Axox engineered a lightweight Next.js edge platform with instant full-text search, offline-first paper indexing, bandwidth-saving document pre-compression, and modular course directories designed specifically for student workflows.',
    impactMetrics: [
      { label: 'Active University Students', value: '15,000+' },
      { label: 'Digitized Past Exam Papers', value: '4,500+' },
      { label: 'Avg Mobile Page Load', value: '< 650ms' },
      { label: 'Monthly Study Sessions', value: '85,000+' },
    ],
    technologies: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Edge CDN', 'PostgreSQL', 'Full-Text Indexing'],
    features: [
      'Fast-loading digital past examination repository categorized by faculty, department, and semester',
      'Instant keyword search indexing thousands of exam questions and module codes',
      'Low-bandwidth mobile revision mode optimized for cellular networks',
      'Crowdsourced peer-reviewed student summaries and lecture annotations',
      'Downloadable PDF packs formatted for offline library and transit study'
    ],
    architectureHighlights: [
      {
        title: 'Edge-Cached Static Distribution',
        desc: 'Static exam metadata and question directories pre-rendered at the edge to achieve sub-second page delivery across high-latency mobile networks.'
      },
      {
        title: 'Adaptive Asset Compression',
        desc: 'Automated on-the-fly document optimization drastically lowering payload sizes for students conserving mobile data bundles.'
      },
      {
        title: 'Hierarchical Course Taxonomies',
        desc: 'Intuitive multi-level navigation tree matching nationwide university syllabi and degree structures.'
      }
    ],
    quote: {
      text: 'Axox took what was a clunky, distributed paper chase and turned it into the definitive everyday digital revision hub for Zimbabwean university students.',
      author: 'Founding Team',
      role: 'nots.co.zw'
    }
  },
  {
    slug: 'joyful-co-zw',
    id: 'joyful-rsvp',
    title: 'The Journey of Effortless Event RSVPs: joyful.co.zw',
    subtitle: 'Eliminating event registration headaches with real-time guest tracking and smart tickets.',
    client: 'joyful.co.zw',
    liveUrl: 'https://joyful.co.zw',
    category: 'events',
    badge: 'Events & RSVP Suite',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    overview: 'joyful.co.zw modernizes weddings, private celebrations, and corporate galas with customized digital landing pages, instant QR-code guest check-ins, and automated RSVP tracking.',
    challenge: 'Organizers routinely suffered from manual WhatsApp headcount tracking, unconfirmed seat allocations, and chaotic on-site guest check-in bottlenecks that caused delays and security concerns.',
    solution: 'Designed an elegant, mobile-responsive invitation platform with automated WhatsApp confirmations, real-time table assignments, and single-scan gate verification.',
    impactMetrics: [
      { label: 'Successful Events Hosted', value: '250+' },
      { label: 'Guests Checked-in Seamlessly', value: '45,000+' },
      { label: 'RSVP Confirmation Rate', value: '94%' },
      { label: 'Gate Scan Time', value: '< 2.5s' },
    ],
    technologies: ['React', 'Next.js', 'QR Code Verification', 'Tailwind CSS', 'Cloud Functions', 'SMS & WhatsApp API'],
    features: [
      'Bespoke digital invitation websites with custom RSVP forms and diet preferences',
      'Automated WhatsApp and SMS confirmation alerts sent directly to registered attendees',
      'Dynamic seating chart manager synchronizing real-time table assignments',
      'Cryptographic QR code ticket generation for counterfeit-proof venue admissions',
      'Organizer dashboard with real-time check-in velocity and attendance rates'
    ],
    architectureHighlights: [
      {
        title: 'Zero-Lag Gate Scanner PWA',
        desc: 'Offline-tolerant QR scanning application allowing security and hostesses to validate tickets instantly even with patchy venue Wi-Fi.'
      },
      {
        title: 'Real-time Webhook Integration',
        desc: 'Instant updates to guest registers and organizers as attendees accept or decline invitations.'
      }
    ],
    quote: {
      text: 'joyful transformed our guest coordination. No more lost spreadsheets or WhatsApp chaos—our check-in queue moved faster than ever before.',
      author: 'Event Director',
      role: 'Private Celebrations Partner'
    }
  },
  {
    slug: 'unify-co-zw',
    id: 'unify-housing',
    title: 'Transforming Student Housing Management: unify.co.zw',
    subtitle: 'Connecting students with verified university accommodation and streamlined rental workflows.',
    client: 'unify.co.zw',
    liveUrl: 'https://unify.co.zw',
    category: 'proptech',
    badge: 'PropTech & Living',
    heroImage: '/shousing.png',
    overview: 'Unify transforms student housing by providing a transparent marketplace where students browse verified private accommodations, verify security credentials, and pay deposits securely.',
    challenge: 'Students faced rampant subletting scams, non-standardized rental agreements, lack of photo transparency, and zero visibility into off-campus property conditions.',
    solution: 'Built an end-to-end property portal featuring verified landlord profiles, room inventory management, deposit escrow tracking, and digital maintenance requests.',
    impactMetrics: [
      { label: 'Verified Student Rooms', value: '1,800+' },
      { label: 'Off-Campus Communities', value: '12+' },
      { label: 'Rental Fraud Incidents', value: '0 Reported' },
      { label: 'Listing-to-Lease Velocity', value: '3.4 Days' },
    ],
    technologies: ['Next.js', 'Mapbox API', 'Payment Gateways', 'TypeScript', 'Prisma ORM', 'Tailwind CSS'],
    features: [
      'Comprehensive property listings with verified badge criteria and high-res photo tours',
      'Radius search filtering accommodations by proximity to university campus gates',
      'Direct landlord messaging and integrated booking application flows',
      'Roommate matching preferences and amenity checklists (Wi-Fi, solar backup, borehole water)',
      'Digital lease signing and transparent fee breakdowns'
    ],
    architectureHighlights: [
      {
        title: 'Geospatial Campus Boundary Mapping',
        desc: 'Fast distance-to-campus calculation showing walking and commute times for each residence.'
      },
      {
        title: 'Multi-Tenant Landlord Console',
        desc: 'Dedicated portal for accommodation owners to manage room availability, tenant KYC, and lease agreements.'
      }
    ],
    quote: {
      text: 'Unify brought safety and certainty to what used to be a stressful semester kickoff for thousands of students and parents.',
      author: 'Operations Lead',
      role: 'unify.co.zw'
    }
  },
  {
    slug: 'enterprise-microfinance',
    id: 'loanpro-enterprise',
    title: 'Modernizing Lending Workflows for Enterprise Microfinance',
    subtitle: 'High-throughput loan origination, automated underwriting, and real-time portfolio monitoring.',
    client: 'FinTech Banking Partner',
    category: 'fintech',
    badge: 'Fintech & Lending',
    heroImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
    overview: 'A bespoke financial operating system built for regional microfinance institutions and lenders requiring automated borrower scoring, multi-tier loan schedules, and automated general ledger synchronization.',
    challenge: 'Manual underwriting created a 5-day loan turnaround bottleneck and resulted in high default rates due to delayed DPD (Days Past Due) tracking and fragmented loan ledgers.',
    solution: 'Engineered an automated underwriting engine with instant rule-based decisions, automated repayment ledgers, and live regulatory compliance dashboards.',
    impactMetrics: [
      { label: 'Underwriting Turnaround', value: 'Minutes (was 5d)' },
      { label: 'Portfolio Health Visibility', value: '100% Real-time' },
      { label: 'Reduction in Early Default', value: '-38%' },
      { label: 'Monthly Origination Vol', value: '$2.4M+' },
    ],
    technologies: ['Microservices', 'RESTful API Suite', 'Automated Accounting GL', 'Docker', 'PostgreSQL', 'Redis'],
    features: [
      'Automated borrower scoring engine evaluating affordability criteria in seconds',
      'Flexible interest amortization engines handling declining balance, flat, and balloon loans',
      'Integrated payment gateway reconciliations with mobile money and bank rails',
      'Automated SMS collections reminders and delinquent loan escalation pipelines',
      'Comprehensive audit trails compliant with national banking and credit registry standards'
    ],
    architectureHighlights: [
      {
        title: 'Double-Entry Accounting Core',
        desc: 'Deterministic transaction engine ensuring financial ledgers remain balanced across disbursements, accruals, and repayments.'
      },
      {
        title: 'Event-Driven Workflow Automation',
        desc: 'Kafka/Redis-backed pipeline orchestrating credit checks, KYC validations, and loan officer approvals.'
      }
    ],
    quote: {
      text: 'Axox engineered a loan system that cut our turnaround time from nearly a week to minutes without compromising our risk posture.',
      author: 'Chief Credit Officer',
      role: 'Enterprise Lending Partner'
    }
  },
];
