import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Maximize2,
  Play,
  Star,
  TrendingUp,
} from 'lucide-react';
import {
  FEATURED_CASE_STUDY,
  FULLPAGE_PROJECTS,
  PlatformType,
  PortfolioProject,
  SHOWCASE_PROJECTS,
  SITE_CONFIG,
} from '../data/portfolioData';

interface PortfolioPageProps {
  onOpenContact: (platform?: string) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenContact,
  onSelectProject,
}) => {
  const [viewFilter, setViewFilter] = useState<'all' | 'showcases' | 'fullpages'>('all');
  const [platformFilter, setPlatformFilter] = useState<'All' | PlatformType>('All');

  const port = SITE_CONFIG.portfolioPage;
  const home = SITE_CONFIG.homePage;

  const filteredShowcases = SHOWCASE_PROJECTS.filter(
    (p) => platformFilter === 'All' || p.platform === platformFilter
  );
  const filteredFullPages = FULLPAGE_PROJECTS.filter(
    (p) => platformFilter === 'All' || p.platform === platformFilter
  );

  const platforms: Array<'All' | PlatformType> = [
    'All',
    'Wix',
    'Squarespace',
    'Shopify',
    'WordPress',
  ];

  return (
    <div className="min-h-screen text-slate-100 bg-[#10192B]">
      {/* Portfolio Hero */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#202E43]/60 bg-radial-gradient">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wide">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{port.heroEyebrow}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.12]">
                {port.heroHeadlineLine1} <br />
                <span className="text-blue-500 relative inline-block">
                  {port.heroHighlightWord}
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
                {port.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{port.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('showcases-gallery')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-full bg-[#152033] hover:bg-[#202E43] text-white font-semibold text-sm border border-[#202E43] flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                  <span>{port.heroSecondaryCta}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#202E43]/60">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-xs font-bold text-white">
                    {port.heroBadge1}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white">
                    {port.heroBadge2}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#202E43] bg-gradient-to-b from-[#18253B] to-[#10192B]">
                <img
                  src={port.heroImage}
                  alt="Portfolio Multi-Platform Showcase"
                  className="w-full h-auto object-cover object-top max-h-[500px]"
                />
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

      {/* Filter Bar */}
      <section className="py-6 bg-[#10192B] border-b border-[#202E43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 p-1 bg-[#152033] rounded-xl border border-[#202E43]">
            <button
              type="button"
              onClick={() => setViewFilter('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-[#AAB7CC] hover:text-white'
              }`}
            >
              All Captures ({filteredShowcases.length + filteredFullPages.length})
            </button>
            <button
              type="button"
              onClick={() => setViewFilter('showcases')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewFilter === 'showcases'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-[#AAB7CC] hover:text-white'
              }`}
            >
              Multi-Screen Showcases ({filteredShowcases.length})
            </button>
            <button
              type="button"
              onClick={() => setViewFilter('fullpages')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewFilter === 'fullpages'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-[#AAB7CC] hover:text-white'
              }`}
            >
              Full-Page Designs ({filteredFullPages.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {platforms.map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatformFilter(plat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  platformFilter === plat
                    ? 'bg-blue-600 border-blue-500 text-white'
                    : 'bg-[#152033] border-[#202E43] text-[#AAB7CC] hover:text-white hover:border-blue-500/40'
                }`}
              >
                {plat === 'All' ? 'All Platforms' : plat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery 1: Multi-Screen Client Showcases */}
      {(viewFilter === 'all' || viewFilter === 'showcases') && (
        <section
          id="showcases-gallery"
          className="py-20 bg-[#F5F7FB] text-slate-900 border-b border-[#DCE3EF]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-wider">
                  {port.showcasesEyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
                  {port.showcasesHeading}
                </h2>
                <p className="text-base text-slate-600 max-w-xl">
                  {port.showcasesSubtitle}
                </p>
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Showing {filteredShowcases.length} UI &amp; Build Case Studies
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredShowcases.map((project) => (
                <div
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#DCE3EF] shadow-md hover:shadow-2xl hover:border-blue-400 transition-all flex flex-col"
                >
                  <div className="bg-[#10192B] px-4 py-2.5 flex items-center gap-2 border-b border-slate-800">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="text-[10px] text-slate-400 font-mono ml-2 truncate">
                      {project.liveDomainLabel}
                    </span>
                    <span className="ml-auto px-2 py-0.5 rounded bg-blue-600/20 text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                      {project.platform}
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                          {project.category}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {project.highlight}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-semibold text-blue-600">
                      <span>Click to view full design</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery 2: Full-Page Website Designs */}
      {(viewFilter === 'all' || viewFilter === 'fullpages') && (
        <section
          id="fullpages-gallery"
          className="py-20 bg-[#10192B] border-b border-[#202E43]/60"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/20">
                  {port.fullPagesEyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
                  {port.fullPagesHeading}
                </h2>
                <p className="text-sm sm:text-base text-[#AAB7CC] max-w-xl">
                  {port.fullPagesSubtitle}
                </p>
              </div>
              <div className="text-xs text-slate-400 font-medium">
                Showing {filteredFullPages.length} Full-Page Layouts
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredFullPages.map((project) => (
                <div
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className="group cursor-pointer bg-[#152033] rounded-2xl overflow-hidden border border-[#202E43] shadow-lg hover:shadow-2xl hover:border-blue-500/60 transition-all flex flex-col"
                >
                  <div className="bg-[#0A101D] px-4 py-2.5 flex items-center gap-2 border-b border-[#202E43]">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="text-[10px] text-slate-400 font-mono ml-2 truncate">
                      {project.liveDomainLabel}
                    </span>
                    <span className="ml-auto px-2 py-0.5 rounded bg-blue-600/20 text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                      {project.platform}
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0A101D]">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                          {project.category}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {project.highlight}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#AAB7CC] mt-2 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#202E43]/60 mt-4 flex items-center justify-between text-xs font-semibold text-blue-400">
                      <span>Click to view full page</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Case Study Spotlight */}
      <section className="py-20 bg-[#F5F7FB] text-slate-900 border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-wider">
                {port.caseStudyEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
                {port.caseStudyHeading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {FEATURED_CASE_STUDY.description}
              </p>
              <div className="space-y-3 pt-2">
                {port.caseStudyBullets.map((bullet) => (
                  <div key={bullet} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                    <span className="text-sm font-semibold text-slate-800">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(FEATURED_CASE_STUDY)}
                  className="px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{port.caseStudyCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                onClick={() => onSelectProject(FEATURED_CASE_STUDY)}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-[#DCE3EF] bg-white shadow-xl p-3 hover:border-blue-400 transition-all"
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <img
                    src={FEATURED_CASE_STUDY.imageUrl}
                    alt={FEATURED_CASE_STUDY.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Summary */}
      <section className="py-16 bg-[#10192B] border-b border-[#202E43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-[#152033] border border-[#202E43]">
              <div className="text-2xl font-extrabold font-heading text-white mb-1">
                {port.metric1Value}
              </div>
              <div className="text-xs text-[#AAB7CC]">{port.metric1Label}</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#152033] border border-[#202E43]">
              <div className="text-2xl font-extrabold font-heading text-white mb-1">
                {port.metric2Value}
              </div>
              <div className="text-xs text-[#AAB7CC]">{port.metric2Label}</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#152033] border border-[#202E43]">
              <div className="text-2xl font-extrabold font-heading text-white mb-1">
                {port.metric3Value}
              </div>
              <div className="text-xs text-[#AAB7CC]">{port.metric3Label}</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#152033] border border-[#202E43]">
              <div className="text-2xl font-extrabold font-heading text-white mb-1">
                {port.metric4Value}
              </div>
              <div className="text-xs text-[#AAB7CC]">{port.metric4Label}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
                {port.ctaHeading}
              </h2>
              <p className="text-base sm:text-lg text-blue-100">
                {port.ctaSubtitle}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="px-8 py-4 rounded-full bg-white text-blue-700 hover:bg-slate-100 font-extrabold text-base shadow-2xl active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{port.ctaButtonText}</span>
                <ArrowRight className="w-5 h-5 text-blue-700" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
