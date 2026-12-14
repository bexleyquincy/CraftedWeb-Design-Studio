import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  Layers,
  Layout,
  Play,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  DELIVERY_STANDARDS,
  FAQ_ITEMS,
  PortfolioProject,
  SERVICES,
  SHOWCASE_PROJECTS,
  SITE_CONFIG,
} from '../data/portfolioData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenContact: (platform?: string) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenContact,
  onSelectProject,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const home = SITE_CONFIG.homePage;

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return Layout;
      case 'Sparkles':
        return Sparkles;
      case 'ShoppingBag':
        return ShoppingBag;
      case 'Globe':
      default:
        return Globe;
    }
  };

  const whyIcons = [Layers, TrendingUp, Smartphone, ShieldCheck];

  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/portfolio');
    }
  };

  return (
    <div className="min-h-screen text-slate-100 bg-[#10192B]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#202E43]/60 bg-radial-gradient">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{home.heroEyebrow}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.12]">
                {home.heroHeadlineLine1}{' '}
                <br className="hidden sm:inline" />
                {home.heroHeadlineLine2}{' '}
                <span className="text-blue-500 relative inline-block">
                  {home.heroHighlightWord}
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-blue-500"
                    viewBox="0 0 200 12"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 9C58 3 142 3 198 9"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#AAB7CC] leading-relaxed max-w-xl">
                {home.heroSubtitle}
              </p>

              <div className="inline-flex items-start sm:items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#152033]/95 border border-blue-500/25 text-xs sm:text-[13px] font-medium text-slate-200 leading-snug max-w-xl shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 mt-1 sm:mt-0 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                <span>{home.heroAvailabilityLine}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={scrollToPortfolio}
                  className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{home.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="px-6 py-3.5 rounded-full bg-[#152033] hover:bg-[#202E43] text-white font-semibold text-sm border border-[#202E43] flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                  <span>{home.heroSecondaryCta}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#202E43]/60">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400 shrink-0">
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-sm sm:text-base text-white tabular-nums">
                      {SITE_CONFIG.metrics.projectsDelivered}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#AAB7CC] leading-tight">
                      {SITE_CONFIG.metrics.projectsLabel}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-sm sm:text-base text-white tabular-nums">
                      {SITE_CONFIG.metrics.clientSatisfaction}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#AAB7CC] leading-tight">
                      {SITE_CONFIG.metrics.satisfactionLabel}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400 shrink-0">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-sm sm:text-base text-white">
                      {SITE_CONFIG.metrics.platformsCount}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#AAB7CC] leading-tight">
                      {SITE_CONFIG.metrics.platformsLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div
                  onClick={() => onSelectProject(SHOWCASE_PROJECTS[3])}
                  className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#202E43] bg-gradient-to-b from-[#18253B] to-[#10192B] cursor-pointer group"
                >
                  <img
                    src={home.heroImage}
                    alt="Featured Website Design Showcase"
                    className="w-full h-auto object-cover object-top max-h-[520px] group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10192B] via-transparent to-transparent opacity-40 pointer-events-none" />
                </div>

                <div className="absolute -top-4 right-2 sm:right-6 bg-[#10192B]/95 backdrop-blur-md border border-[#202E43] rounded-xl px-4 py-2.5 shadow-xl flex items-center gap-3 animate-bounce-subtle">
                  <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-white">
                      {home.heroBadgeTopTitle}
                    </div>
                    <div className="text-[11px] font-semibold text-blue-400 -mt-0.5">
                      {home.heroBadgeTopSubtitle}
                    </div>
                  </div>
                </div>

                <div className="absolute top-1/3 -right-2 sm:-right-4 bg-[#10192B]/95 backdrop-blur-md border border-[#202E43] rounded-xl px-4 py-2.5 shadow-xl flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-white">
                      {home.heroBadgeMidTitle}
                    </div>
                    <div className="text-[11px] font-semibold text-blue-400 -mt-0.5">
                      {home.heroBadgeMidSubtitle}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 text-right pointer-events-none">
                  <span className="font-heading italic font-bold text-xl sm:text-2xl text-white/90 drop-shadow-md">
                    {home.heroScriptText}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Strip */}
      <section className="py-7 bg-[#0C1423] border-b border-[#202E43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-xs uppercase font-bold tracking-widest text-slate-400 shrink-0 text-center md:text-left">
              {home.platformsHeading}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm font-bold">
              {home.platformsList.map((platform, idx) => (
                <div
                  key={platform}
                  className={`flex items-center gap-1.5 transition-colors ${
                    idx < 4
                      ? 'text-white font-extrabold text-base tracking-wide'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {idx < 4 && (
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                  )}
                  <span>{platform}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Platforms / Services Overview (Light Contrast Section) */}
      <section className="py-20 bg-[#F5F7FB] text-slate-900 border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-wider">
              {home.servicesEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              {home.servicesHeading}
            </h2>
            <p className="text-base text-slate-600">{home.servicesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => {
              const IconComp = getServiceIcon(service.iconName);
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-7 border border-[#DCE3EF] shadow-sm hover:shadow-xl hover:border-blue-300 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-400">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-1.5 pt-3 border-t border-slate-100 text-xs text-slate-500">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-5 mt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onOpenContact(service.title)}
                      className="text-xs font-bold text-blue-600 group-hover:text-blue-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{service.cta.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => {
                onNavigate('/services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/25 inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>{home.servicesCtaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Selected Work / Portfolio Section */}
      <section
        id="portfolio-section"
        className="py-20 bg-[#10192B] border-b border-[#202E43]/60 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/20">
                {home.portfolioEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
                {home.portfolioHeading}{' '}
                <span className="text-blue-500">{home.portfolioHighlight}</span>
              </h2>
              <p className="text-sm sm:text-base text-[#AAB7CC] max-w-xl">
                {home.portfolioSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onNavigate('/portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-2.5 rounded-full border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white text-xs font-bold tracking-wide transition-all inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>{home.portfolioCtaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWCASE_PROJECTS.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-[#152033] border border-[#202E43] hover:border-blue-500/60 shadow-lg hover:shadow-2xl transition-all duration-200 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0A101D]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152033] via-transparent to-transparent opacity-30" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#10192B]/90 backdrop-blur-sm border border-[#202E43] text-[10px] font-bold uppercase tracking-wider text-blue-300">
                    {project.platform}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-400 mb-1">
                      {project.category}
                    </div>
                    <h3 className="font-heading font-bold text-base text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#AAB7CC] mt-1.5 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between border-t border-[#202E43]/60 mt-4">
                    <span className="text-xs text-[#AAB7CC] group-hover:text-white transition-colors">
                      View Project
                    </span>
                    <div className="w-7 h-7 rounded-full bg-blue-600/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us / Value Section */}
      <section className="py-20 bg-[#F5F7FB] text-slate-900 border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-wider">
                {home.whyEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
                {home.whyHeading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                {home.whySubtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                {home.whyCards.map((card, idx) => {
                  const IconComp = whyIcons[idx % whyIcons.length];
                  return (
                    <div
                      key={card.title}
                      className="p-4 rounded-xl bg-white border border-[#DCE3EF] shadow-sm flex items-start gap-3.5"
                    >
                      <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          {card.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{home.whyCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md rounded-2xl overflow-hidden bg-white border border-[#DCE3EF] shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F7FB]">
                  <img
                    src={home.whyGrowthImage}
                    alt={home.whyEngineTitle}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 space-y-3 bg-white">
                  <div className="text-center">
                    <h3 className="font-heading font-extrabold text-lg text-slate-900">
                      {home.whyEngineTitle}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      {home.whyEngineDescription}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-left">
                    <div className="bg-[#F5F7FB] p-3 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-500 font-bold uppercase">
                        {home.whyStat1Label}
                      </span>
                      <div className="text-sm font-bold text-blue-600">
                        {home.whyStat1Value}
                      </div>
                    </div>
                    <div className="bg-[#F5F7FB] p-3 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-500 font-bold uppercase">
                        {home.whyStat2Label}
                      </span>
                      <div className="text-sm font-bold text-blue-600">
                        {home.whyStat2Value}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Agencies & Creative Studios Section */}
      <section className="py-20 bg-[#10192B] border-b border-[#202E43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/20">
              {home.agencyEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              {home.agencyHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#AAB7CC] leading-relaxed">
              {home.agencySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {home.agencyCards.map((card, idx) => {
              const agencyIcons = [Zap, Layers, TrendingUp];
              const IconComp = agencyIcons[idx % agencyIcons.length];
              return (
                <div
                  key={card.id}
                  className="p-7 rounded-2xl bg-[#152033] border border-[#202E43] hover:border-blue-500/50 shadow-lg transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-600/15 border border-blue-500/25 text-[10px] font-bold uppercase tracking-wider text-blue-300">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#AAB7CC] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => onOpenContact('White-Label Agency Partnership')}
              className="px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 inline-flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <span>{home.agencyCtaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Build Standards & Client Feedback Section */}
      <section className="py-20 bg-[#0C1423] border-b border-[#202E43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/20">
              {home.testimonialsEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              {home.testimonialsHeading}{' '}
              <span className="text-blue-500">{home.testimonialsHighlight}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#AAB7CC]">
              {home.testimonialsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERY_STANDARDS.map((item) => (
              <div
                key={item.id}
                className="p-7 rounded-2xl bg-[#152033] border border-[#202E43] shadow-lg flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold font-mono text-blue-400">
                      {item.tag}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-600/15 border border-blue-500/25 text-[10px] font-bold uppercase tracking-wider text-blue-300">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#AAB7CC] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#202E43]/60">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-heading font-bold text-xs flex items-center justify-center border border-blue-400/40 shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-white">
                      {item.footerTitle}
                    </h4>
                    <p className="text-xs text-[#AAB7CC]">{item.footerSubtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-[#10192B] border-b border-[#202E43]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-bold uppercase tracking-wider">
              {home.faqEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              {home.faqHeading}
            </h2>
            <p className="text-sm text-[#AAB7CC]">{home.faqSubtitle}</p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-[#202E43] bg-[#152033] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-semibold text-sm sm:text-base text-white hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#AAB7CC] leading-relaxed border-t border-[#202E43]/40 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-black/10 blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{home.ctaBadge}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
                {home.ctaHeading}
              </h2>
              <p className="text-base sm:text-lg text-blue-100">
                {home.ctaSubtitle}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="px-8 py-4 rounded-full bg-white text-blue-700 hover:bg-slate-100 font-extrabold text-base shadow-2xl active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{home.ctaButtonText}</span>
                <ArrowRight className="w-5 h-5 text-blue-700" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
