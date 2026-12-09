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

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  platform: PlatformType;
  quote: string;
  rating: number;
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
  designerRole: 'Website Designer & E-Commerce Specialist',
  tagline: 'Clean Design. High-Converting Websites.',
  contactEmail: 'testimonyysamuel@proton.me',
  whatsappNumber: '2349065484605',
  whatsappDisplay: '+234 906 548 4605',
  whatsappUrl:
    'https://wa.me/2349065484605?text=Hi%20Testimony%2C%20I%20would%20like%20to%20book%20a%20free%20website%20design%20call.',
  founderBio:
    'I help businesses, creators, and e-commerce brands launch high-converting websites across Wix, Squarespace, Shopify, and WordPress.',
  founderStory: [
    'My work started with a simple realization: too many great businesses lose customers before a conversation even begins because their website feels slow, cluttered, or untrustworthy.',
    'Today, I partner directly with founders, service businesses, and online stores to design and build bespoke websites on the platform that actually fits their goals—whether that is Wix Studio for flexible booking flows, Squarespace for refined brand storytelling, Shopify for high-converting product sales, or WordPress for scalable content and SEO.',
    'Every build is crafted mobile-first, speed-tested, and handed over cleanly so you can run your business with confidence from day one.',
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
      'Freelance Website Designer & E-Commerce Specialist building fast, responsive, conversion-ready websites.',
    specialtyPrimary: 'Core Platforms: Wix · Squarespace · Shopify · WordPress',
    specialtySecondary: 'Available for new client builds & redesigns worldwide',
    copyrightText: 'CraftedWeb Studio. All rights reserved.',
    foundedByText: 'Website Design & E-Commerce Studio',
  },
  metrics: {
    projectsDelivered: '45+',
    projectsLabel: 'Websites & Stores Launched',
    clientSatisfaction: '100%',
    satisfactionLabel: 'Mobile-Responsive Builds',
    platformsCount: '4 Core',
    platformsLabel: 'Wix, Squarespace, Shopify & WP',
  },
  homePage: {
    heroEyebrow: 'Website Designer & E-Commerce Specialist',
    heroHeadlineLine1: 'Websites Built to',
    heroHeadlineLine2: 'Engage &',
    heroHighlightWord: 'Convert.',
    heroSubtitle:
      'Custom websites and e-commerce stores crafted across Wix, Squarespace, Shopify, and WordPress—designed for speed, mobile clarity, and measurable growth.',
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
      'Browse real client websites and e-commerce storefronts built on WordPress, Wix, Squarespace, and Shopify.',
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
    testimonialsEyebrow: 'Client Feedback',
    testimonialsHeading: 'Real Results.',
    testimonialsHighlight: 'Happy Clients.',
    testimonialsSubtitle:
      'Feedback from business owners and brand founders who launched with CraftedWeb Studio.',
    faqEyebrow: 'Common Questions',
    faqHeading: 'Frequently Asked Questions',
    faqSubtitle:
      'Clear answers on timelines, choosing the right platform, mobile responsiveness, and post-launch support.',
    ctaBadge: 'Accepting New Projects',
    ctaHeading: 'Ready to Launch a Website That Converts?',
    ctaSubtitle:
      'Tell me about your business and goals—let us choose the right platform and build a site your customers trust.',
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
    heroEyebrow: 'Selected Client Work',
    heroHeadlineLine1: 'Designed for Trust.',
    heroHighlightWord: 'Built to Convert.',
    heroSubtitle:
      'Explore multi-screen project showcases and full-page desktop designs across Shopify, WordPress, Wix, and Squarespace.',
    heroPrimaryCta: 'Book a Free Call',
    heroSecondaryCta: 'Browse Projects',
    heroImage:
      '/assets/aistudio/Portfolio_3_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_3de9ea48.jpg',
    heroBadge1: '8 Complete Client Builds',
    heroBadge2: '16 Detailed Visual Captures',
    showcasesEyebrow: 'Multi-Screen Presentations',
    showcasesHeading: 'Featured Client Showcases',
    showcasesSubtitle:
      'Complete multi-page architectures spanning beauty e-commerce, automotive, travel, architecture, gifts, lighting, apparel, and logistics.',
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
      'Custom Wix Studio responsive layouts',
      'Wix Bookings & appointment calendars',
      'Lead capture & quote request flows',
      'Full redesigns & speed optimization',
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
      'Bespoke Fluid Engine page styling',
      'Portfolio & case study showcases',
      'Acuity Scheduling & service menus',
      'Mobile spacing & typography polish',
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
      'Storefront theme setup & customization',
      'Product catalog, collections & variants',
      'Payment, shipping & tax configuration',
      'Cart drawer upsells & checkout trust UX',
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
      'Custom Elementor & Gutenberg layouts',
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
    category: 'E-Commerce Storefront',
    viewType: 'showcase',
    description:
      'Designed a high-converting beauty and skincare storefront with clear category navigation, social proof badges, and streamlined mobile checkout.',
    imageUrl:
      '/assets/aistudio/Portfolio_1_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_5c8b3b7c.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_1b_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_8d8a9f0d.png',
    companionLabel: 'Full Storefront View',
    highlight: 'Beauty E-Commerce',
    services: 'Shopify Store Setup, Product Merchandising, Category UX, Payment Badges',
    overview:
      'Built a warm, trustworthy beauty marketplace featuring curated hero promotions, visual category tiles, quick-add best sellers, and verified buyer reviews.',
    details:
      'Structured product discovery around routine concerns and top-rated essentials to reduce friction from landing page to checkout.',
    liveDomainLabel: 'glowora-beauty.store',
  },
  {
    id: 'autodrive-motors',
    title: 'AutoDrive — Automotive Dealership',
    platform: 'WordPress',
    category: 'Inventory & Lead Gen',
    viewType: 'showcase',
    description:
      'Created a multi-page dealership platform with instant make/body/price inventory filtering, service scheduling, and trust metrics that drive test-drive leads.',
    imageUrl:
      '/assets/aistudio/Portfolio_2_car_website_by_VICTORIA_AKINPELU_Wordpress_fe329843.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_2b_car_website_by_VICTORIA_AKINPELU_Wordpress_59218f3f.jpg',
    companionLabel: 'Full Homepage View',
    highlight: 'Searchable Inventory',
    services: 'WordPress Custom Build, Vehicle Filter Bar, Service Pages, Lead Forms',
    overview:
      'Unified Home, Inventory, Services, Finance, and About pages into a crisp blue-and-navy automotive experience built for rapid vehicle lookup.',
    details:
      'Added multi-criteria search directly below the hero fold alongside verified dealership stats (10,000+ vehicles sold, 5-star customer rating).',
    liveDomainLabel: 'autodrive-motors.com',
  },
  {
    id: 'wanderlust-travel',
    title: 'Wanderlust — Travel & Tourism Portal',
    platform: 'WordPress',
    category: 'Travel & Bookings',
    viewType: 'showcase',
    description:
      'Built an inspiring travel and tour booking website featuring destination cards, itinerary search bars, and package comparison pages.',
    imageUrl:
      '/assets/aistudio/Portfolio_3_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_3de9ea48.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_3b_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_42a7476e.jpg',
    companionLabel: 'Full Travel Page View',
    highlight: 'Trip Discovery UX',
    services: 'WordPress Design, Package Filtering, Itinerary Detail Pages, Inquiry Funnel',
    overview:
      'Transformed complex multi-country tour offerings into an approachable, high-clarity travel site with date/guest trip search and clear per-person pricing.',
    details:
      'Dedicated destination spotlight layouts (Bali, Maldives, Santorini, Dubai) combine visual highlights, inclusions, and instant booking CTAs.',
    liveDomainLabel: 'wanderlust-escapes.com',
  },
  {
    id: 'architex-studio',
    title: 'Architex — Architecture & Design Firm',
    platform: 'WordPress',
    category: 'Corporate Portfolio',
    viewType: 'showcase',
    description:
      'Designed an editorial architecture website showcasing residential and commercial projects, a 4-step studio process, and high-intent quote requests.',
    imageUrl:
      '/assets/aistudio/Portfolio_4_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_6a17414f.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_4b_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_c8f7729b.jpg',
    companionLabel: 'Desktop Hero & Grid',
    highlight: 'Architectural Showcase',
    services: 'WordPress & Elementor, Filterable Project Grid, Consultation Funnel',
    overview:
      'Paired bold architectural photography with clean white space, project category filters (Residential, Commercial, Interior, Urban), and studio credibility metrics.',
    details:
      'Positioned the 4-stage firm workflow and client testimonials cleanly above the fold-out quote CTA to attract higher-value retainers.',
    liveDomainLabel: 'architex-studio.com',
  },
  {
    id: 'ember-vellum',
    title: 'Ember & Vellum — Luxury Gifts & Candles',
    platform: 'Wix',
    category: 'Editorial E-Commerce',
    viewType: 'showcase',
    description:
      'Crafted an editorial gifting store featuring an interactive mood-based gift finder, bespoke monogram personalization, and curated bundle pricing.',
    imageUrl:
      '/assets/aistudio/Portfolio_5_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix_5fa34b57.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_5b_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix__1__3c2e9758.png',
    companionLabel: 'Full Editorial Store',
    highlight: 'Interactive Gift Finder',
    services: 'Wix Studio Design, Bespoke Personalization Form, Bundle Merchandising',
    overview:
      'Elevated luxury candle and heirloom gift shopping through magazine-grade serif typography, tactile product photography, and recipient-mood filtering.',
    details:
      'Included an inline handwritten note & monogram builder plus a "Complete the Moment" 3-item bundle block to lift average order value.',
    liveDomainLabel: 'emberandvellum.co',
  },
  {
    id: 'beyonders-lighting',
    title: 'Beyonders — Bespoke Home Illumination',
    platform: 'Squarespace',
    category: 'Luxury Home Services',
    viewType: 'showcase',
    description:
      'Built an atmospheric dark-mode Squarespace site highlighting architectural lighting transformations, zip-code concierge checks, and consultation bookings.',
    imageUrl:
      '/assets/aistudio/Portfolio_6_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace_36677a4b.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_6b_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace__1__5cc5b33d.png',
    companionLabel: 'Full Vertical Experience',
    highlight: 'Luxury Brand Aesthetic',
    services: 'Squarespace 7.1 Custom Design, Consultation Form, Residential & Commercial Galleries',
    overview:
      'Replaced generic contractor styling with a refined twilight palette, gold accent typography, and dedicated residential vs. commercial showcases.',
    details:
      'Structured the service promise ("Four steps. Zero ladders.") and safety credentials to convert high-end estate owners on the first visit.',
    liveDomainLabel: 'beyonderslight.com',
  },
  {
    id: 'nocturne-apparel',
    title: 'Nocturne — Custom Costumes & Apparel',
    platform: 'Wix',
    category: 'Themed Apparel Drop',
    viewType: 'showcase',
    description:
      'Designed an immersive limited-edition costume storefront with archetype filtering, interactive bundle hotspots, and urgency countdown metrics.',
    imageUrl:
      '/assets/aistudio/Portfolio_7_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix_075cf93d.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_7b_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix__1__7d4490be.jpg',
    companionLabel: 'Full Storefront Scroll',
    highlight: 'Drop-Style Merchandising',
    services: 'Wix Studio Storefront, Lookbook Gallery, Interactive Bundle Builder',
    overview:
      'Combined moody editorial photography with structured product grids ("The Macabre", "The Mythical", "The Icon", "The Ethereal") for high-impact browsing.',
    details:
      'Added interactive lookbook hotspots and guaranteed delivery-deadline trust blocks to maximize seasonal conversion speed.',
    liveDomainLabel: 'nocturnevault.shop',
  },
  {
    id: 'velocity-logistics',
    title: 'Velocity Logistics — Global Freight Portal',
    platform: 'Wix',
    category: 'B2B Corporate & Tracking',
    viewType: 'showcase',
    description:
      'Built a corporate freight and supply-chain website featuring inline quote request forms, shipment tracking lookup, and industry capability grids.',
    imageUrl:
      '/assets/aistudio/Portfolio_8_Logistics_website_by_VICTORIA_AKINPELU_Wix_9a3aa576.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_8b_Logistics_website_by_VICTORIA_AKINPELU_Wix_32d12888.jpg',
    companionLabel: 'Full Corporate Site',
    highlight: 'B2B Quote Funnel',
    services: 'Wix Corporate Build, Multi-Field Quote Form, Shipment Tracking UI',
    overview:
      'Balanced enterprise credibility (25+ years experience, 99% on-time delivery) with fast, friction-free quote capture right inside the hero and service pages.',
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
    category: 'Full-Page Storefront',
    viewType: 'fullpage',
    description:
      'Complete vertical beauty e-commerce page featuring hero promo banner, 7-category icon strip, best-seller grid, and multi-payment footer.',
    imageUrl:
      '/assets/aistudio/Portfolio_1b_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_8d8a9f0d.png',
    companionImageUrl:
      '/assets/aistudio/Portfolio_1_Make_up_website_from_VICTORIA_AKINPELU_Wordpress_5c8b3b7c.jpg',
    companionLabel: '4-Panel Showcase',
    highlight: 'High-Conversion Store',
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
    category: 'Full-Page Lead Gen',
    viewType: 'fullpage',
    description:
      'High-impact automotive homepage uniting dramatic vehicle hero imagery, multi-dropdown inventory search, and dealership trust badges.',
    imageUrl:
      '/assets/aistudio/Portfolio_2b_car_website_by_VICTORIA_AKINPELU_Wordpress_59218f3f.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_2_car_website_by_VICTORIA_AKINPELU_Wordpress_fe329843.jpg',
    companionLabel: '5-Screen Showcase',
    highlight: 'Inventory Search UI',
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
    category: 'Full-Page Travel Site',
    viewType: 'fullpage',
    description:
      'Complete travel homepage with check-in/check-out trip finder, destination photo tiles, featured package cards, and newsletter capture.',
    imageUrl:
      '/assets/aistudio/Portfolio_3b_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_42a7476e.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_3_Travel_and_Torism_lifestyle_from_VICTORIA_AKINPELU_Wordpress_3de9ea48.jpg',
    companionLabel: '5-Screen Showcase',
    highlight: 'Package Conversion',
    services: 'WordPress Travel Design, Booking Search Bar, Destination Grid',
    overview:
      'Designed around effortless vacation planning with prominent dates/traveler controls and transparent starting package rates.',
    details:
      'Blends aspirational photography with clear value pillars (200+ destinations, 24/7 support, safe booking).',
    liveDomainLabel: 'wanderlust-escapes.com/home',
  },
  {
    id: 'architex-fullpage',
    title: 'Architex — Studio Hero & Project Grid',
    platform: 'WordPress',
    category: 'Full-Page Corporate',
    viewType: 'fullpage',
    description:
      'Crisp modern architecture homepage combining full-bleed building visuals, service search bar, studio stats, and featured residences.',
    imageUrl:
      '/assets/aistudio/Portfolio_4b_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_c8f7729b.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_4_Buidling_Architeture_from_VICTORIA_AKINPELU_Wordpress_6a17414f.jpg',
    companionLabel: '5-Screen Showcase',
    highlight: 'Editorial Precision',
    services: 'WordPress & Elementor Pro, Portfolio Cards, Service Pillars',
    overview:
      'Balanced architectural presentation pairing warm orange accents with generous whitespace and clear 4-column featured residences.',
    details:
      'Delivers immediate credibility with 250+ completed projects, 120+ happy clients, and 15+ industry awards.',
    liveDomainLabel: 'architex-studio.com/home',
  },
  {
    id: 'ember-vellum-fullpage',
    title: 'Ember & Vellum — Full Editorial Scroll',
    platform: 'Wix',
    category: 'Full-Page Storefront',
    viewType: 'fullpage',
    description:
      'Long-form luxury candle and heirloom gift experience with interactive mood selector, bento catalog grid, personalization form, and FAQ.',
    imageUrl:
      '/assets/aistudio/Portfolio_5b_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix__1__3c2e9758.png',
    companionImageUrl:
      '/assets/aistudio/Portfolio_5_Deep_gift_for_guy_and_girl_like_candle_by_KAZEEM_LABAIKA._A_Wix_5fa34b57.jpg',
    companionLabel: '4-Panel Showcase',
    highlight: 'Bespoke Gifting UX',
    services: 'Wix Studio Editorial Build, Custom Bento Grid, Monogram Builder',
    overview:
      'Full storytelling scroll guiding shoppers from mood discovery to curated gift unboxing details and customer letters.',
    details:
      'Every section alternates light linen and charcoal surfaces to sustain visual engagement across the entire shopping journey.',
    liveDomainLabel: 'emberandvellum.co/archive',
  },
  {
    id: 'beyonders-fullpage',
    title: 'Beyonders — Full Luxury Scroll',
    platform: 'Squarespace',
    category: 'Full-Page Service Site',
    viewType: 'fullpage',
    description:
      'Complete luxury illumination site featuring night-architecture hero, 4-estate gallery, white-glove process, reviews, and inquiry form.',
    imageUrl:
      '/assets/aistudio/Portfolio_6b_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace__1__5cc5b33d.png',
    companionImageUrl:
      '/assets/aistudio/Portfolio_6_Home_Beautification_with_light_by_KAZEEM_LABAIKA._A_Squarespace_36677a4b.jpg',
    companionLabel: '3-Panel Showcase',
    highlight: 'Squarespace Custom UI',
    services: 'Squarespace 7.1, Bespoke Dark Theme, Consultation Intake',
    overview:
      'Full vertical presentation demonstrating how Squarespace can deliver bespoke, high-end architectural branding.',
    details:
      'Integrates safety credentials, commercial/residential highlights, client testimonials, and a frictionless consultation form.',
    liveDomainLabel: 'beyonderslight.com/home',
  },
  {
    id: 'nocturne-fullpage',
    title: 'Nocturne — Full Lookbook & Drop Store',
    platform: 'Wix',
    category: 'Full-Page Apparel Store',
    viewType: 'fullpage',
    description:
      'Full dark-mode apparel drop site with archetype cards, hotspot bundle builder, limited-edition countdown, and style filter.',
    imageUrl:
      '/assets/aistudio/Portfolio_7b_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix__1__7d4490be.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_7_Halloween_custom_website_by_KAZEEM_LABAIKA._A_Wix_075cf93d.jpg',
    companionLabel: '3-Panel Showcase',
    highlight: 'Interactive Lookbook',
    services: 'Wix Studio E-Commerce, Bundle Configurator, Lookbook Grid',
    overview:
      'Full vertical page structured to build anticipation and guide shoppers seamlessly into high-margin costume sets.',
    details:
      'Includes customer gallery social proof, clear dispatch deadlines, and drop-notification signup.',
    liveDomainLabel: 'nocturnevault.shop/collection',
  },
  {
    id: 'velocity-fullpage',
    title: 'Velocity Logistics — Full Corporate Page',
    platform: 'Wix',
    category: 'Full-Page B2B Site',
    viewType: 'fullpage',
    description:
      'Comprehensive logistics homepage featuring 6 service pillars, shipment tracking lookup, global coverage map, and 4-step workflow.',
    imageUrl:
      '/assets/aistudio/Portfolio_8b_Logistics_website_by_VICTORIA_AKINPELU_Wix_32d12888.jpg',
    companionImageUrl:
      '/assets/aistudio/Portfolio_8_Logistics_website_by_VICTORIA_AKINPELU_Wix_9a3aa576.jpg',
    companionLabel: '4-Screen Showcase',
    highlight: 'Enterprise B2B UX',
    services: 'Wix Corporate Layout, Tracking Search, Industry Verticals, Insights Blog',
    overview:
      'Full-length enterprise layout presenting freight forwarding, warehousing, customs clearance, and real-time tracking in one cohesive flow.',
    details:
      'Combines partner brand trust logos, regional network metrics, testimonials, and dual quote/contact CTAs.',
    liveDomainLabel: 'velocitylogistics.io/home',
  },
];

export const FEATURED_CASE_STUDY: PortfolioProject = SHOWCASE_PROJECTS[5];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-01',
    name: 'Amara Okafor',
    initials: 'AO',
    role: 'Founder, Glowora Beauty',
    platform: 'Shopify',
    quote:
      'Our online beauty store went from a cluttered template to a crisp, mobile-ready storefront that customers actually trust at checkout. Orders started flowing the very week we launched.',
    rating: 5,
  },
  {
    id: 'test-02',
    name: 'Daniel Brooks',
    initials: 'DB',
    role: 'Managing Director, Velocity Logistics',
    platform: 'Wix',
    quote:
      'Clear communication from discovery to launch. Our new Wix website organizes all our freight services cleanly and the quote form brings in qualified B2B leads every week.',
    rating: 5,
  },
  {
    id: 'test-03',
    name: 'Claire Bennett',
    initials: 'CB',
    role: 'Principal, Architex & Co.',
    platform: 'WordPress',
    quote:
      'We needed a fast WordPress portfolio that showed our residential work properly on phones and desktops. The layout, speed, and post-launch walkthrough exceeded expectations.',
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    question: 'How long does a typical website project take?',
    answer:
      'Most custom service websites on Wix, Squarespace, or WordPress take 1 to 2 weeks from discovery to launch. Larger Shopify e-commerce stores with extensive product catalogs typically take 2 to 3 weeks depending on content readiness.',
  },
  {
    id: 'faq-02',
    question: 'How do I choose between Wix, Squarespace, Shopify, and WordPress?',
    answer:
      'On our free discovery call, I match your business model to the right platform: Shopify is best for dedicated product e-commerce, Squarespace excels for clean brand and portfolio storytelling, Wix & Wix Studio shine for flexible layouts and bookings, and WordPress works best for content-heavy sites, searchable listings, and deep SEO control.',
  },
  {
    id: 'faq-03',
    question: 'Will my website look great and load fast on mobile phones?',
    answer:
      'Yes. Every website is designed mobile-first and tested across smartphone, tablet, and desktop breakpoints before launch, with compressed imagery and clean navigation built for smooth loading.',
  },
  {
    id: 'faq-04',
    question: 'Do you provide post-launch support and training?',
    answer:
      'Absolutely. After launch, you receive a clear handover walkthrough showing how to edit text, swap images, or add products yourself—plus dedicated post-launch support for questions or future updates.',
  },
  {
    id: 'faq-05',
    question: 'What do you need from me to get started?',
    answer:
      'Just click "Book a Free Call" or message me on WhatsApp or Email with a brief summary of your business and goals. We will review examples, confirm the best platform, and map out your timeline.',
  },
];
