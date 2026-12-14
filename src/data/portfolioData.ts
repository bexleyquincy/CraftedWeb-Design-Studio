export type PlatformType = 'Wix' | 'Squarespace' | 'Shopify' | 'WordPress';

export interface CtaAction {
  label: string;
  actionType: 'contact_popup' | 'internal_page' | 'scroll_section' | 'external_url';
  target: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  platform: PlatformType;
  title: string;
  description: string;
  iconName: 'Layout' | 'Sparkles' | 'ShoppingBag' | 'Globe';
  deliverables: string[];
  cta: CtaAction;
}

export interface ServiceDetailBlock {
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  ctaText: string;
  ctaAction: CtaAction;
  imageUrl: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  platform: PlatformType;
  category: string;
  viewType: 'showcase' | 'fullpage';
  description: string;
  imageUrl: string;
  companionImageUrl?: string;
  companionLabel?: string;
  highlight: string;
  services: string;
  overview: string;
  details: string;
  liveDomainLabel: string;
}

export interface DeliveryStandardItem {
  id: string;
  tag: string;
  badge: string;
  title: string;
  description: string;
  initials: string;
  footerTitle: string;
  footerSubtitle: string;
}

export interface AgencyPartnerCard {
  id: string;
  title: string;
  badge: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'CraftedWeb',
  brandSubtext: 'DESIGN STUDIO',
  designerName: 'Testimony Samuel',
  designerRole: 'Web Builder, E-Commerce Specialist & White-Label Agency Partner',
  tagline: 'Clean Design. High-Converting Websites.',
  contactEmail: 'testimonyysamuel@proton.me',
  whatsappNumber: '2349065484605',
  whatsappDisplay: '+234 906 548 4605',
  whatsappUrl:
    'https://wa.me/2349065484605?text=Hi%20Testimony%2C%20I%20would%20like%20to%20book%20a%20free%20website%20design%20call.',
  founderBio:
    'I partner with businesses, founders, and creative agencies to build high-converting websites across Wix, Squarespace, Shopify, and WordPress.',
  founderStory: [
    'My work started with a simple realization: too many great businesses and creative concepts lose customers before a conversation even begins because their live website feels slow, cluttered, or poorly executed.',
    'Today, I partner both directly with business owners and behind the scenes under NDA with branding, paid ads, and SEO agencies—turning Figma files or brand guidelines into fast, bespoke websites across Wix Studio, Squarespace, Shopify, and WordPress.',
    'Every build is crafted mobile-first, speed-tested, and handed over cleanly so clients and agency teams can launch with confidence.',
  ],
  ownerPhoto: '/assets/aistudio/443ac159dcce6c7643714cda0ea75c0e_c593a1e6.png',
  navigation: {
    homeLabel: 'Home',
    servicesLabel: 'Services',
    portfolioLabel: 'Portfolio',
    aboutLabel: 'About',
    faqLabel: 'FAQ',
    ctaLabel: 'Book a Free Call',
  },
  socials: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    x: 'https://x.com',
  },
  footer: {
    description:
      'Web Builder, E-Commerce Specialist & White-Label Agency Partner delivering fast, responsive, conversion-ready websites.',
    specialtyPrimary: 'Core Platforms: Wix · Squarespace · Shopify · WordPress',
    specialtySecondary: 'Available for direct builds & white-label agency partnerships',
    copyrightText: 'CraftedWeb Studio. All rights reserved.',
    foundedByText: 'Direct Business Builds & White-Label Agency Partner',
  },
  metrics: {
    projectsDelivered: '45+',
    projectsLabel: 'Websites & Stores Built',
    clientSatisfaction: '100%',
    satisfactionLabel: 'Mobile-Responsive Builds',
    platformsCount: '4 Core',
    platformsLabel: 'Wix, Squarespace, Shopify & WP',
  },
  homePage: {
    heroEyebrow: 'Web Builder, E-Commerce Specialist & White-Label Agency Partner',
    heroHeadlineLine1: 'Websites Built to',
    heroHeadlineLine2: 'Engage &',
    heroHighlightWord: 'Convert.',
    heroSubtitle:
      'Custom websites and e-commerce stores crafted across Wix, Squarespace, Shopify, and WordPress—designed for speed, mobile clarity, and measurable growth.',
    heroAvailabilityLine:
      'Available for direct business builds & white-label agency partnerships (Figma-to-live, overflow builds & landing pages).',
    heroPrimaryCta: 'View My Work',
    heroSecondaryCta: 'Book a Free Call',
    heroImage:
      '/assets/aistudio/Portfolio_4b_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_c8f7729b.jpg',
    heroBadgeTopTitle: '4 Core Platforms',
    heroBadgeTopSubtitle: 'Wix · Squarespace · Shopify · WP',
    heroBadgeMidTitle: 'Conversion-Focused',
    heroBadgeMidSubtitle: 'Mobile-First UI/UX',
    heroScriptText: 'Design. Build. Launch.',
    platformsHeading: 'Specialized Across 4 Industry-Leading Web Platforms:',
    platformsList: [
      'Wix & Wix Studio',
      'Squarespace',
      'Shopify',
      'WordPress',
      'WooCommerce',
      'Elementor Pro',
    ],
    servicesEyebrow: 'Core Platforms & Services',
    servicesHeading: 'Four Platforms. Tailored to Your Business.',
    servicesSubtitle:
      'From booking-driven service sites to high-converting online stores, every build is matched to the right platform for long-term ease and growth.',
    servicesCtaText: 'Explore All Services',
    portfolioEyebrow: 'Selected Work',
    portfolioHeading: 'Recent Website Designs',
    portfolioHighlight: 'in Action',
    portfolioSubtitle:
      'Explore UI & build case studies and concept storefronts crafted across WordPress, Wix, Squarespace, and Shopify.',
    portfolioCtaText: 'View Full Portfolio',
    whyEyebrow: 'Why Work With Me',
    whyHeading: 'Strategy-First Design That Pays for Itself',
    whySubtitle:
      'I go beyond templates. Every layout, call-to-action, and mobile breakpoint is engineered to turn visitors into inquiries and paying customers.',
    whyCtaText: 'Book a Free Call',
    whyGrowthImage:
      '/assets/aistudio/Portfolio_6_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace_36677a4b.jpg',
    whyEngineTitle: 'Built for Speed, Trust & Sales',
    whyEngineDescription:
      'Clean navigation, crisp product presentation, and friction-free checkout or booking paths across every screen size.',
    whyStat1Label: 'Responsive Standard',
    whyStat1Value: 'Desktop & Mobile',
    whyStat2Label: 'Delivery Workflow',
    whyStat2Value: '4-Step Launch',
    whyCards: [
      {
        title: 'Multi-Platform Mastery',
        description: 'Honest recommendations across Wix, Squarespace, Shopify, and WordPress.',
      },
      {
        title: 'Conversion Architecture',
        description: 'Clear messaging, visual hierarchy, and friction-free user journeys.',
      },
      {
        title: 'Mobile-First Precision',
        description: 'Every section tested for phones, tablets, and desktop monitors.',
      },
      {
        title: 'Post-Launch Confidence',
        description: 'Handover walkthroughs and ongoing support when you need updates.',
      },
    ],
    agencyEyebrow: 'For Agencies & Creative Studios',
    agencyHeading: 'White-Label Partner for Agencies & Studios',
    agencySubtitle:
      'Need a reliable, behind-the-scenes builder who works under your brand name and NDA? I help Paid Ads, Branding, and SEO agencies clear their build queue fast.',
    agencyCtaText: 'Request My Agency Rate Card',
    agencyCards: [
      {
        id: 'agency-ppc',
        title: 'Paid Ads (PPC & Meta) Agencies',
        badge: '48–72 Hr Turnaround',
        description:
          '48–72 hour turnarounds on high-converting Shopify, WordPress, and Wix Studio landing pages engineered to maximize ROAS.',
      },
      {
        id: 'agency-branding',
        title: 'Branding & Design Studios',
        badge: 'Figma-to-Live',
        description:
          'You keep creative control and client ownership—hand over your Figma files or brand guidelines, and I deliver a pixel-perfect live site.',
      },
      {
        id: 'agency-seo',
        title: 'SEO & Marketing Agencies',
        badge: 'Speed & Structure',
        description:
          'On-demand technical execution for Core Web Vitals speed fixes, site restructures, and scalable content templates.',
      },
    ] as AgencyPartnerCard[],
    testimonialsEyebrow: 'Workflow & Delivery',
    testimonialsHeading: 'Build Standards &',
    testimonialsHighlight: 'Client Feedback',
    testimonialsSubtitle:
      'What direct clients and partner agencies can rely on from kick-off to launch—fast communication, Figma-accurate builds, and clean technical handoff.',
    faqEyebrow: 'Common Questions',
    faqHeading: 'Frequently Asked Questions',
    faqSubtitle:
      'Clear answers on timelines, white-label agency partnerships, choosing the right platform, mobile responsiveness, and post-launch support.',
    ctaBadge: 'Accepting Direct & Agency Projects',
    ctaHeading: 'Ready to Launch a Website That Converts?',
    ctaSubtitle:
      'Tell me about your direct business build or agency overflow queue—let us choose the right platform and ship a site built to convert.',
    ctaButtonText: 'Book a Free Call',
  },
  servicesPage: {
    heroEyebrow: 'Platform Services',
    heroHeadlineLine1: 'Web Design Across',
    heroHeadlineLine2: 'Four Core',
    heroHighlightWord: 'Platforms',
    heroSubtitle:
      'Whether you need a custom Wix Studio site, an editorial Squarespace brand, a high-converting Shopify store, or a scalable WordPress build, I handle everything from wireframe to launch.',
    heroPrimaryCta: 'Book a Free Call',
    heroSecondaryCta: 'See Platform Breakdown',
    heroImage:
      '/assets/aistudio/Portfolio_2_car_website_by_VICTORIA_AKINPELU_Wordpress_fe329843.jpg',
    heroIndicators: [
      { title: '4 Core Platforms', subtitle: 'Wix, Squarespace, Shopify, WP' },
      { title: 'Mobile-First', subtitle: 'Tested Across Devices' },
      { title: 'SEO & Speed', subtitle: 'Clean Launch Setup' },
    ],
    coreEyebrow: 'What I Build',
    coreHeading: 'My 4 Core Website Platforms',
    coreSubtitle:
      'Each platform serves a distinct business need. Here is how I design, customize, and optimize each one.',
    detailsEyebrow: 'Deep-Dive Capabilities',
    detailsHeading: 'Built for Performance',
    detailsHighlight: '& Easy Management',
    detailsSubtitle:
      'Every project combines visual polish with practical tools your team can update effortlessly.',
    blocks: [
      {
        tag: 'Platform 01 — Wix & Wix Studio',
        title: 'Custom Wix & Wix Studio Business Websites',
        description:
          'Modern, responsive business websites featuring custom layouts, Wix Bookings integration, lead-capture forms, and smooth interactive transitions tailored for service providers and corporate brands.',
        bullets: [
          'Responsive breakpoint tuning across desktop, tablet, and mobile',
          'Wix Bookings, quote request forms, and automated inquiry routing',
          'Clean CMS collections so your team can update services effortlessly',
        ],
        ctaText: 'Start a Wix Project',
        ctaAction: { label: 'Start a Wix Project', actionType: 'contact_popup', target: '' },
        imageUrl:
          '/assets/aistudio/Portfolio_8_Logistics_website_by_VICTORIA_AKINPELU_Wix_9a3aa576.jpg',
      },
      {
        tag: 'Platform 02 — Squarespace',
        title: 'Clean, High-Converting Squarespace Brand Sites',
        description:
          'Editorial typography, refined spacing, and high-impact portfolio or service galleries designed on Squarespace 7.1 Fluid Engine for creative studios, consultants, and luxury local brands.',
        bullets: [
          'Custom Fluid Engine grid styling beyond standard Squarespace presets',
          'Acuity Scheduling & consultation request pipelines built right in',
          'Crisp image optimization and cohesive visual storytelling',
        ],
        ctaText: 'Start a Squarespace Project',
        ctaAction: { label: 'Start a Squarespace Project', actionType: 'contact_popup', target: '' },
        imageUrl:
          '/assets/aistudio/Portfolio_6_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace_36677a4b.jpg',
      },
      {
        tag: 'Platform 03 — Shopify',
        title: 'High-Converting Shopify E-Commerce Stores',
        description:
          'Conversion-engineered online stores with clean category merchandising, persuasive product pages, seamless cart drawers, and trusted multi-gateway checkout setup.',
        bullets: [
          'Full product catalog, variant setup, and collection architecture',
          'Payment gateways (Stripe, PayPal, Apple Pay) & shipping rules configured',
          'Upsell sections, trust badges, and mobile-first thumb-friendly checkout',
        ],
        ctaText: 'Start a Shopify Store',
        ctaAction: { label: 'Start a Shopify Store', actionType: 'contact_popup', target: '' },
        imageUrl:
          '/assets/aistudio/Portfolio_1_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_5c8b3b7c.jpg',
      },
      {
        tag: 'Platform 04 — WordPress',
        title: 'Custom WordPress & Elementor Business Websites',
        description:
          'Flexible, SEO-ready WordPress sites built with Elementor or clean block architecture—ideal for searchable inventories, multi-page corporate sites, blogs, and custom directories.',
        bullets: [
          'Custom Elementor & block templates with lightweight plugin stacks',
          'Searchable listings, filterable galleries, and dynamic post types',
          'Core Web Vitals speed tuning, caching, and on-page SEO foundations',
        ],
        ctaText: 'Start a WordPress Project',
        ctaAction: { label: 'Start a WordPress Project', actionType: 'contact_popup', target: '' },
        imageUrl:
          '/assets/aistudio/Portfolio_4_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_6a17414f.jpg',
      },
    ] as ServiceDetailBlock[],
    processEyebrow: 'How We Work Together',
    processHeading: '4-Step Design & Launch Workflow',
    processSubtitle: 'A clear, transparent process from our first call to going live.',
    processImage:
      '/assets/aistudio/Portfolio_5_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix_5fa34b57.jpg',
    ctaHeading: 'Not Sure Which Platform Fits Best?',
    ctaSubtitle:
      'Book a free discovery call and I will recommend the best platform for your budget, content, and growth goals.',
    ctaButtonText: 'Book a Free Call',
  },
  portfolioPage: {
    heroEyebrow: 'Selected Work & Case Studies',
    heroHeadlineLine1: 'Designed for Trust.',
    heroHighlightWord: 'Built to Convert.',
    heroSubtitle:
      'Explore multi-screen UI & build case studies and concept storefronts across Shopify, WordPress, Wix, and Squarespace.',
    heroPrimaryCta: 'Book a Free Call',
    heroSecondaryCta: 'Browse Projects',
    heroImage:
      '/assets/aistudio/Portfolio_3_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_3de9ea48.jpg',
    heroBadge1: '8 UI & Build Case Studies',
    heroBadge2: '16 Detailed Visual Captures',
    showcasesEyebrow: 'Multi-Screen Presentations',
    showcasesHeading: 'Featured UI & Build Case Studies',
    showcasesSubtitle:
      'Concept storefronts and multi-page architectures spanning beauty e-commerce, automotive, travel, architecture, gifts, lighting, apparel, and logistics.',
    fullPagesEyebrow: 'Full-Page Inspections',
    fullPagesHeading: 'Complete Desktop Page Designs',
    fullPagesSubtitle:
      'Click any design card below to inspect the full vertical page hierarchy, calls to action, and visual pacing.',
    caseStudyEyebrow: 'Featured Spotlight',
    caseStudyHeading: 'Beyonders — Luxury Lighting Experience on Squarespace',
    caseStudyBullets: [
      'Custom dark-editorial storytelling tailored for high-ticket residential & commercial inquiries',
      'Interactive before-and-after project gallery plus concise 4-step white-glove service breakdown',
      'Streamlined consultation form engineered to qualify high-intent homeowners effortlessly',
    ],
    caseStudyCtaText: 'Inspect Full Case Study',
    metric1Value: '4 Core',
    metric1Label: 'Platforms Mastered',
    metric2Value: '16 Views',
    metric2Label: 'Showcase & Full-Page Shots',
    metric3Value: '100%',
    metric3Label: 'Mobile & Tablet Tested',
    metric4Value: '1–3 Wks',
    metric4Label: 'Typical Launch Turnaround',
    ctaHeading: 'Want Results Like These for Your Brand?',
    ctaSubtitle:
      'Let us design and launch a website tailored to your audience and business model.',
    ctaButtonText: 'Book a Free Call',
  },
  aboutPage: {
    heroEyebrow: 'About the Designer',
    heroHeadlineLine1: 'Crafting Websites',
    heroHeadlineLine2: 'That',
    heroHighlightWord: 'Perform.',
    heroPrimaryCta: 'Book a Free Call',
    heroSecondaryCta: 'Read My Story',
    heroQuoteText:
      'Great design is not just how a site looks—it is how clearly it guides visitors to trust you and take action.',
    heroGreetingPrefix: 'Focused on',
    heroRoleCallout: 'Wix · Squarespace · Shopify · WordPress',
    heroImage:
      '/assets/aistudio/Skool_Community_Growth_Dashboard_1f90cb40.png',
    storyEyebrow: 'My Story & Approach',
    storyHeading: 'Design Meets Real Business Strategy',
    storyImageBadgeRole: 'Website Designer & E-Commerce Specialist',
    storyCtaText: 'Explore My Services',
    storyPillars: [
      'Wix & Wix Studio Expert',
      'Squarespace Brand Designer',
      'Shopify Store Specialist',
      'WordPress & Elementor Pro',
    ],
    philosophyEyebrow: 'Design Principles',
    philosophyHeading: 'Clean Structure.',
    philosophyHighlight: 'Clear Conversions.',
    philosophySubtitle:
      'Every project is grounded in four practical principles that keep your website fast, clear, and profitable.',
    philosophyCards: [
      {
        title: 'Clarity Over Clutter',
        description:
          'Visitors understand what you offer and what to click within three seconds of landing.',
      },
      {
        title: 'Right Platform Fit',
        description:
          'I match your goals to Wix, Squarespace, Shopify, or WordPress—never forcing the wrong tool.',
      },
      {
        title: 'Mobile-First Craft',
        description:
          'Layouts are refined for mobile thumbs and fast loading on real-world connections.',
      },
      {
        title: 'Reliable Partnership',
        description:
          'Clear milestones, responsive communication, and dependable post-launch support.',
      },
    ],
    skillsEyebrow: 'Capabilities',
    skillsHeading: 'What Every Build Includes',
    skillsDescription:
      'From initial wireframe strategy to post-launch training, your website ships complete with the technical fundamentals baked in.',
    skillsImage:
      '/assets/aistudio/Portfolio_5_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix_5fa34b57.jpg',
    skillsCtaText: 'View Portfolio Work',
    skillsList: [
      '01. Custom UI/UX & Conversion Copy Structure',
      '02. Wix Studio, Squarespace, Shopify & WordPress Builds',
      '03. Payment, Booking & Lead-Form Integrations',
      '04. Mobile & Tablet Responsive Optimization',
      '05. On-Page SEO, Metadata & Speed Compression',
      '06. Post-Launch Training & Ongoing Support',
    ],
    processEyebrow: '4-Step Workflow',
    processHeading: 'From Idea to Live Launch.',
    processHighlight: 'Step by Step.',
    processSubtitle:
      'A structured four-phase workflow keeps every website project predictable and stress-free.',
    ctaHeading: 'Let’s Build Your Next Website Together.',
    ctaSubtitle:
      'Have a new business launch or redesign in mind? Reach out today for a free consultation.',
    ctaButtonText: 'Book a Free Call',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-wix',
    number: '01',
    platform: 'Wix',
    title: 'Wix & Wix Studio',
    description:
      'Modern custom business websites with Wix Bookings, responsive breakpoints, and smooth interactive redesigns.',
    iconName: 'Layout',
    deliverables: [
      'Pixel-perfect builds from your Figma files or brand guidelines',
      'Custom Wix Studio responsive layouts',
      'Wix Bookings & appointment calendars',
      'Lead capture & quote request flows',
    ],
    cta: { label: 'Inquire About Wix', actionType: 'contact_popup', target: '' },
  },
  {
    id: 'service-squarespace',
    number: '02',
    platform: 'Squarespace',
    title: 'Squarespace',
    description:
      'Clean, high-converting brand, portfolio, and service websites crafted on Squarespace 7.1 Fluid Engine.',
    iconName: 'Sparkles',
    deliverables: [
      'Custom Fluid Engine builds from Figma or studio brand kits',
      'Bespoke Fluid Engine page styling',
      'Portfolio & case study showcases',
      'Acuity Scheduling & service menus',
    ],
    cta: { label: 'Inquire About Squarespace', actionType: 'contact_popup', target: '' },
  },
  {
    id: 'service-shopify',
    number: '03',
    platform: 'Shopify',
    title: 'Shopify',
    description:
      'High-converting online stores with strategic merchandising, clean product setup, and payment & checkout optimization.',
    iconName: 'ShoppingBag',
    deliverables: [
      'High-converting landing pages & custom storefront builds from Figma',
      'Storefront theme setup & customization',
      'Product catalog, collections & variants',
      'Payment, shipping & cart drawer upsell UX',
    ],
    cta: { label: 'Inquire About Shopify', actionType: 'contact_popup', target: '' },
  },
  {
    id: 'service-wordpress',
    number: '04',
    platform: 'WordPress',
    title: 'WordPress',
    description:
      'Custom Elementor and block-based business websites engineered for speed, searchability, and scalable blogs.',
    iconName: 'Globe',
    deliverables: [
      'Figma-to-Elementor/Gutenberg builds with clean, scalable structure',
      'Searchable listings & dynamic content',
      'Core Web Vitals caching & speed setup',
      'Clean on-page SEO & security hardening',
    ],
    cta: { label: 'Inquire About WordPress', actionType: 'contact_popup', target: '' },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discovery',
    description:
      'We clarify your business goals, target customers, required features, and choose the best platform—Wix, Squarespace, Shopify, or WordPress.',
  },
  {
    stepNumber: '02',
    title: 'Design',
    description:
      'I craft clean wireframes, visual hierarchy, color systems, and persuasive page flow tailored to your brand identity.',
  },
  {
    stepNumber: '03',
    title: 'Build & Optimize',
    description:
      'Your site is developed with responsive mobile breakpoints, payment/booking integrations, image compression, and foundational SEO.',
  },
  {
    stepNumber: '04',
    title: 'Launch',
    description:
      'After thorough cross-device QA testing, we connect your domain, go live smoothly, and walk through easy self-management.',
  },
];

export const SHOWCASE_PROJECTS: PortfolioProject[] = [
  {
    id: 'glowora-beauty',
    title: 'Glowora — Beauty & Skincare Store',
    platform: 'Shopify',
    category: 'Shopify · Concept Storefront',
    viewType: 'showcase',
    description:
      'Concept beauty and skincare storefront engineered for high-intent product discovery, clear category navigation, and streamlined mobile checkout.',
    imageUrl:
      '/assets/aistudio/Portfolio_1_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_5c8b3b7c.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_1b_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_8d8a9f0d.png',
    companionLabel: 'Full Storefront View',
    highlight: 'Beauty Concept',
    services: 'Shopify Store Architecture, Product Merchandising, Category UX, Trust Badges',
    overview:
      'Concept beauty marketplace demonstrating curated hero promotions, visual category tiles, quick-add best sellers, and social proof layout structure.',
    details:
      'Structured product discovery around routine concerns and top-rated essentials to reduce friction from landing page to checkout.',
    liveDomainLabel: 'glowora-beauty.store',
  },
  {
    id: 'autodrive-motors',
    title: 'AutoDrive — Automotive Dealership',
    platform: 'WordPress',
    category: 'WordPress · UI & Build Case Study',
    viewType: 'showcase',
    description:
      'UI & build case study for a multi-page dealership portal featuring instant make/body/price inventory filtering and test-drive lead capture.',
    imageUrl:
      '/assets/aistudio/Portfolio_2_car_website_by_VICTORIA_AKINPELU_Wordpress_fe329843.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_2b_car_website_by_VICTORIA_AKINPELU_Wordpress_59218f3f.jpg',
    companionLabel: 'Full Homepage View',
    highlight: 'Inventory Case Study',
    services: 'WordPress Custom Build, Vehicle Filter Bar, Service Pages, Lead Forms',
    overview:
      'Unified Home, Inventory, Services, Finance, and About templates into a crisp blue-and-navy automotive case study built for rapid vehicle lookup.',
    details:
      'Demonstrates multi-criteria search directly below the hero fold alongside clear dealership trust blocks and finance calls to action.',
    liveDomainLabel: 'autodrive-motors.com',
  },
  {
    id: 'wanderlust-travel',
    title: 'Wanderlust — Travel & Tourism Portal',
    platform: 'WordPress',
    category: 'WordPress · UI & Build Case Study',
    viewType: 'showcase',
    description:
      'Travel and tour booking case study featuring destination cards, itinerary search bars, and conversion-focused package comparison pages.',
    imageUrl:
      '/assets/aistudio/Portfolio_3_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_3de9ea48.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_3b_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_42a7476e.jpg',
    companionLabel: 'Full Travel Page View',
    highlight: 'Booking UX Study',
    services: 'WordPress Design, Package Filtering, Itinerary Detail Pages, Inquiry Funnel',
    overview:
      'Case study turning multi-country tour offerings into an approachable, high-clarity travel experience with date/guest trip search and clear pricing.',
    details:
      'Dedicated destination spotlight layouts (Bali, Maldives, Santorini, Dubai) combine visual highlights, inclusions, and instant booking CTAs.',
    liveDomainLabel: 'wanderlust-escapes.com',
  },
  {
    id: 'architex-studio',
    title: 'Architex — Architecture & Design Firm',
    platform: 'WordPress',
    category: 'WordPress · UI & Build Case Study',
    viewType: 'showcase',
    description:
      'Editorial architecture UI & build case study showcasing residential and commercial projects, a 4-step studio workflow, and quote requests.',
    imageUrl:
      '/assets/aistudio/Portfolio_4_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_6a17414f.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_4b_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_c8f7729b.jpg',
    companionLabel: 'Desktop Hero & Grid',
    highlight: 'Portfolio Case Study',
    services: 'WordPress & Elementor, Filterable Project Grid, Consultation Funnel',
    overview:
      'Paired bold architectural photography with clean white space, project category filters (Residential, Commercial, Interior, Urban), and studio metrics.',
    details:
      'Positioned the 4-stage firm workflow and consultation intake cleanly to qualify high-value architectural retainers.',
    liveDomainLabel: 'architex-studio.com',
  },
  {
    id: 'ember-vellum',
    title: 'Ember & Vellum — Luxury Gifts & Candles',
    platform: 'Wix',
    category: 'Wix · Concept E-Commerce',
    viewType: 'showcase',
    description:
      'Concept editorial gifting storefront featuring an interactive mood-based gift finder, bespoke monogram personalization, and curated bundles.',
    imageUrl:
      '/assets/aistudio/Portfolio_5_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix_5fa34b57.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_5b_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix__1__3c2e9758.png',
    companionLabel: 'Full Editorial Store',
    highlight: 'Concept E-Commerce',
    services: 'Wix Studio Design, Bespoke Personalization Form, Bundle Merchandising',
    overview:
      'Concept gifting storefront combining magazine-grade serif typography, tactile product presentation, and recipient-mood filtering.',
    details:
      'Includes an inline handwritten note & monogram builder plus a "Complete the Moment" 3-item bundle block designed to lift AOV.',
    liveDomainLabel: 'emberandvellum.co',
  },
  {
    id: 'beyonders-lighting',
    title: 'Beyonders — Bespoke Home Illumination',
    platform: 'Squarespace',
    category: 'Squarespace · UI & Build Case Study',
    viewType: 'showcase',
    description:
      'Atmospheric dark-mode Squarespace case study highlighting architectural lighting transformations, zip-code concierge checks, and bookings.',
    imageUrl:
      '/assets/aistudio/Portfolio_6_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace_36677a4b.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_6b_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace__1__5cc5b33d.png',
    companionLabel: 'Full Vertical Experience',
    highlight: 'Squarespace Case Study',
    services: 'Squarespace 7.1 Custom Design, Consultation Form, Residential & Commercial Galleries',
    overview:
      'Case study replacing generic contractor styling with a refined twilight palette, gold accent typography, and residential vs. commercial galleries.',
    details:
      'Structured the service promise ("Four steps. Zero ladders.") and safety credentials to convert high-ticket homeowners on the first visit.',
    liveDomainLabel: 'beyonderslight.com',
  },
  {
    id: 'nocturne-apparel',
    title: 'Nocturne — Custom Costumes & Apparel',
    platform: 'Wix',
    category: 'Wix · Concept E-Commerce',
    viewType: 'showcase',
    description:
      'Concept limited-edition costume storefront with archetype filtering, interactive bundle hotspots, and seasonal drop urgency metrics.',
    imageUrl:
      '/assets/aistudio/Portfolio_7_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix_075cf93d.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_7b_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix__1__7d4490be.jpg',
    companionLabel: 'Full Storefront Scroll',
    highlight: 'Drop Store Concept',
    services: 'Wix Studio Storefront, Lookbook Gallery, Interactive Bundle Builder',
    overview:
      'Combined moody editorial photography with structured product grids ("The Macabre", "The Mythical", "The Icon", "The Ethereal") for high-impact browsing.',
    details:
      'Features interactive lookbook hotspots and guaranteed delivery-deadline trust blocks engineered for seasonal drop conversion speed.',
    liveDomainLabel: 'nocturnevault.shop',
  },
  {
    id: 'velocity-logistics',
    title: 'Velocity Logistics — Global Freight Portal',
    platform: 'Wix',
    category: 'Wix · UI & Build Case Study',
    viewType: 'showcase',
    description:
      'B2B freight and supply-chain UI & build case study featuring inline quote request forms, shipment tracking lookup, and capability grids.',
    imageUrl:
      '/assets/aistudio/Portfolio_8_Logistics_website_by_VICTORIA_AKINPELU_Wix_9a3aa576.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_8b_Logistics_website_by_VICTORIA_AKINPELU_Wix_32d12888.jpg',
    companionLabel: 'Full Corporate Site',
    highlight: 'B2B Case Study',
    services: 'Wix Corporate Build, Multi-Field Quote Form, Shipment Tracking UI',
    overview:
      'Balanced enterprise credibility with fast, friction-free quote capture positioned directly inside the hero and service pages.',
    details:
      'Organized air, sea, and road freight capabilities alongside industry verticals so logistics buyers find relevant answers immediately.',
    liveDomainLabel: 'velocitylogistics.io',
  },
];

export const FULLPAGE_PROJECTS: PortfolioProject[] = [
  {
    id: 'glowora-fullpage',
    title: 'Glowora — Full Storefront Layout',
    platform: 'Shopify',
    category: 'Shopify · Concept Storefront',
    viewType: 'fullpage',
    description:
      'Complete vertical beauty concept storefront featuring hero promo banner, 7-category icon strip, best-seller grid, and multi-payment footer.',
    imageUrl:
      '/assets/aistudio/Portfolio_1b_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_8d8a9f0d.png',
    companionImageUrl:
      '/assets/aistudio/Portfolio_1_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_5c8b3b7c.jpg',
    companionLabel: '4-Panel Showcase',
    highlight: 'Concept Storefront',
    services: 'Shopify Merchandising, Product Cards, Review Social Proof, Checkout Trust',
    overview:
      'Full desktop storefront hierarchy designed to take shoppers smoothly from seasonal promotion to one-click cart additions.',
    details:
      'Features clear pricing, star ratings, dual promotional banners, trusted brand logos, and newsletter opt-in.',
    liveDomainLabel: 'glowora-beauty.store/home',
  },
  {
    id: 'autodrive-fullpage',
    title: 'AutoDrive — Dealership Desktop View',
    platform: 'WordPress',
    category: 'WordPress · UI & Build Case Study',
    viewType: 'fullpage',
    description:
      'Automotive UI & build case study uniting dramatic vehicle hero imagery, multi-dropdown inventory search, and dealership trust cards.',
    imageUrl:
      '/assets/aistudio/Portfolio_2b_car_website_by_VICTORIA_AKINPELU_Wordpress_59218f3f.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_2_car_website_by_VICTORIA_AKINPELU_Wordpress_fe329843.jpg',
    companionLabel: '5-Screen Showcase',
    highlight: 'UI & Build Study',
    services: 'WordPress Homepage, Custom Search Filters, Trust Metrics, Financing CTA',
    overview:
      'Focused single-scroll layout engineered to capture buyers quickly with keyword, make, body type, and max-price filters.',
    details:
      'Clear visual hierarchy pairs dark-navy hero contrast with clean white stat cards and inspection assurances.',
    liveDomainLabel: 'autodrive-motors.com/home',
  },
  {
    id: 'wanderlust-fullpage',
    title: 'Wanderlust — Full Travel Booking Flow',
    platform: 'WordPress',
    category: 'WordPress · UI & Build Case Study',
    viewType: 'fullpage',
    description:
      'Complete travel UI & build case study with check-in/check-out trip finder, destination photo tiles, featured package cards, and opt-in.',
    imageUrl:
      '/assets/aistudio/Portfolio_3b_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_42a7476e.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_3_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_3de9ea48.jpg',
    companionLabel: '5-Screen Showcase',
    highlight: 'Booking Flow Study',
    services: 'WordPress Travel Design, Booking Search Bar, Destination Grid',
    overview:
      'Designed around effortless vacation planning with prominent dates/traveler controls and transparent starting package rates.',
    details:
      'Blends aspirational photography with clear value pillars and fast itinerary discovery.',
    liveDomainLabel: 'wanderlust-escapes.com/home',
  },
  {
    id: 'architex-fullpage',
    title: 'Architex — Studio Hero & Project Grid',
    platform: 'WordPress',
    category: 'WordPress · UI & Build Case Study',
    viewType: 'fullpage',
    description:
      'Modern architecture case study combining full-bleed building visuals, service search bar, studio stats, and featured residences.',
    imageUrl:
      '/assets/aistudio/Portfolio_4b_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_c8f7729b.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_4_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_6a17414f.jpg',
    companionLabel: '5-Screen Showcase',
    highlight: 'Editorial Case Study',
    services: 'WordPress & Elementor Pro, Portfolio Cards, Service Pillars',
    overview:
      'Balanced architectural presentation pairing warm orange accents with generous whitespace and clear 4-column featured residences.',
    details:
      'Demonstrates structured portfolio credibility blocks alongside clean residential inquiry navigation.',
    liveDomainLabel: 'architex-studio.com/home',
  },
  {
    id: 'ember-vellum-fullpage',
    title: 'Ember & Vellum — Full Editorial Scroll',
    platform: 'Wix',
    category: 'Wix · Concept E-Commerce',
    viewType: 'fullpage',
    description:
      'Long-form concept luxury candle and gift storefront with interactive mood selector, bento catalog grid, personalization form, and FAQ.',
    imageUrl:
      '/assets/aistudio/Portfolio_5b_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix__1__3c2e9758.png',
    companionImageUrl:
      '/assets/aistudio/Portfolio_5_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix_5fa34b57.jpg',
    companionLabel: '4-Panel Showcase',
    highlight: 'Concept Storefront',
    services: 'Wix Studio Editorial Build, Custom Bento Grid, Monogram Builder',
    overview:
      'Full storytelling scroll guiding shoppers from mood discovery to curated gift unboxing details.',
    details:
      'Every section alternates light linen and charcoal surfaces to sustain visual engagement across the entire shopping journey.',
    liveDomainLabel: 'emberandvellum.co/archive',
  },
  {
    id: 'beyonders-fullpage',
    title: 'Beyonders — Full Luxury Scroll',
    platform: 'Squarespace',
    category: 'Squarespace · UI & Build Case Study',
    viewType: 'fullpage',
    description:
      'Complete luxury illumination case study featuring night-architecture hero, 4-estate gallery, white-glove process, and inquiry form.',
    imageUrl:
      '/assets/aistudio/Portfolio_6b_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace__1__5cc5b33d.png',
    companionImageUrl:
      '/assets/aistudio/Portfolio_6_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace_36677a4b.jpg',
    companionLabel: '3-Panel Showcase',
    highlight: 'Squarespace Study',
    services: 'Squarespace 7.1, Bespoke Dark Theme, Consultation Intake',
    overview:
      'Full vertical presentation demonstrating how Squarespace Fluid Engine can deliver bespoke, high-end architectural branding.',
    details:
      'Integrates safety credentials, commercial/residential highlights, and a frictionless consultation form.',
    liveDomainLabel: 'beyonderslight.com/home',
  },
  {
    id: 'nocturne-fullpage',
    title: 'Nocturne — Full Lookbook & Drop Store',
    platform: 'Wix',
    category: 'Wix · Concept E-Commerce',
    viewType: 'fullpage',
    description:
      'Concept dark-mode apparel drop site with archetype cards, hotspot bundle builder, limited-edition countdown, and style filter.',
    imageUrl:
      '/assets/aistudio/Portfolio_7b_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix__1__7d4490be.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_7_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix_075cf93d.jpg',
    companionLabel: '3-Panel Showcase',
    highlight: 'Concept Drop Store',
    services: 'Wix Studio E-Commerce, Bundle Configurator, Lookbook Grid',
    overview:
      'Full vertical page structured to build anticipation and guide shoppers seamlessly into high-margin costume sets.',
    details:
      'Includes customer gallery layout blocks, clear dispatch deadlines, and drop-notification signup.',
    liveDomainLabel: 'nocturnevault.shop/collection',
  },
  {
    id: 'velocity-fullpage',
    title: 'Velocity Logistics — Full Corporate Page',
    platform: 'Wix',
    category: 'Wix · UI & Build Case Study',
    viewType: 'fullpage',
    description:
      'Comprehensive B2B logistics case study featuring 6 service pillars, shipment tracking lookup, global coverage map, and 4-step workflow.',
    imageUrl:
      '/assets/aistudio/Portfolio_8b_Logistics_website_by_VICTORIA_AKINPELU_Wix_32d12888.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_8_Logistics_website_by_VICTORIA_AKINPELU_Wix_9a3aa576.jpg',
    companionLabel: '4-Screen Showcase',
    highlight: 'B2B Case Study',
    services: 'Wix Corporate Layout, Tracking Search, Industry Verticals, Insights Blog',
    overview:
      'Full-length enterprise layout presenting freight forwarding, warehousing, customs clearance, and real-time tracking in one cohesive flow.',
    details:
      'Combines partner brand trust sections, regional network metrics, and dual quote/contact CTAs.',
    liveDomainLabel: 'velocitylogistics.io/home',
  },
];

export const FEATURED_CASE_STUDY: PortfolioProject = SHOWCASE_PROJECTS[5];

export const DELIVERY_STANDARDS: DeliveryStandardItem[] = [
  {
    id: 'std-01',
    tag: '01 · Communication Speed',
    badge: '< 24h Response',
    title: 'Fast, Direct Async Updates',
    description:
      'Whether building directly for a founder or working quietly inside an agency Slack/WhatsApp channel, you get clear milestone updates and zero radio silence from kick-off to launch.',
    initials: 'CS',
    footerTitle: 'Clear Milestone Check-Ins',
    footerSubtitle: 'Direct WhatsApp, email & Loom walkthroughs',
  },
  {
    id: 'std-02',
    tag: '02 · Figma-to-Live Craft',
    badge: 'Pixel-Accurate',
    title: 'Design-Fidelity Execution',
    description:
      'Your typography hierarchy, spacing tokens, hover states, and responsive breakpoints are translated faithfully from Figma or brand guidelines—never squeezed into rigid stock layouts.',
    initials: 'FL',
    footerTitle: 'Responsive Across Breakpoints',
    footerSubtitle: 'Desktop, tablet & mobile layouts tuned cleanly',
  },
  {
    id: 'std-03',
    tag: '03 · Technical Delivery',
    badge: 'Launch-Ready QA',
    title: 'Speed, Forms & Clean Handoff',
    description:
      'Every project ships with compressed imagery, tested forms and checkout/booking paths, clean on-page SEO tags, and a simple handover guide so clients can manage content effortlessly.',
    initials: 'QA',
    footerTitle: 'Production QA Checklist',
    footerSubtitle: 'Speed-checked, NDA-friendly & easy to edit',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    question: 'How long does a typical website project take?',
    answer:
      'Most custom service websites on Wix, Squarespace, or WordPress take 1 to 2 weeks from discovery to launch. Larger Shopify e-commerce stores with extensive product catalogs typically take 2 to 3 weeks, while focused PPC landing pages for agencies ship in 48–72 hours.',
  },
  {
    id: 'faq-02',
    question: 'Do you offer white-label web development for agencies?',
    answer:
      'Yes. I work behind the scenes under NDA for branding studios, paid ads agencies, and SEO teams—building directly from your Figma designs or brand guidelines across Shopify, WordPress, Wix Studio, and Squarespace.',
  },
  {
    id: 'faq-03',
    question: 'How do I choose between Wix, Squarespace, Shopify, and WordPress?',
    answer:
      'On our free discovery call, I match your business model to the right platform: Shopify is best for dedicated product e-commerce, Squarespace excels for clean brand and portfolio storytelling, Wix & Wix Studio shine for flexible layouts and bookings, and WordPress works best for content-heavy sites, searchable listings, and deep SEO control.',
  },
  {
    id: 'faq-04',
    question: 'Will my website look great and load fast on mobile phones?',
    answer:
      'Yes. Every website is designed mobile-first and tested across smartphone, tablet, and desktop breakpoints before launch, with compressed imagery and clean navigation built for smooth loading.',
  },
  {
    id: 'faq-05',
    question: 'Do you provide post-launch support and training?',
    answer:
      'Absolutely. After launch, you receive a clear handover walkthrough showing how to edit text, swap images, or add products yourself—plus dedicated post-launch support for questions or future updates.',
  },
  {
    id: 'faq-06',
    question: 'What do you need from me to get started?',
    answer:
      'Just click "Book a Free Call" or message me on WhatsApp or Email with your goals—or send over your Figma file or agency brief. We will review scope, confirm the best platform, and map out your timeline.',
  },
];
