import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe,
  Layers,
  Play,
  ShieldCheck,
  Smartphone,
  Star,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { PROCESS_STEPS, SITE_CONFIG } from '../data/portfolioData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenContact: (platform?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenContact,
}) => {
  const about = SITE_CONFIG.aboutPage;

  const pillarIcons = [TrendingUp, Layers, Globe, Zap];
  const philosophyIcons = [Star, Smartphone, TrendingUp, ShieldCheck];

  return (
    <div className="min-h-screen text-slate-100 bg-[#10192B]">
      {/* About Hero */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#202E43]/60 bg-radial-gradient">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wide">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{about.heroEyebrow}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.12]">
                {about.heroHeadlineLine1} <br />
                {about.heroHeadlineLine2}{' '}
                <span className="text-blue-500 relative inline-block">
                  {about.heroHighlightWord}
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-blue-500"
                    viewBox="0 0 160 12"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 9C45 3 115 3 158 9"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#AAB7CC] leading-relaxed max-w-xl">
                I&apos;m{' '}
                <span className="text-white font-bold">
                  {SITE_CONFIG.designerName}
                </span>
                , {SITE_CONFIG.founderBio}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{about.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('founder-story')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-full bg-[#152033] hover:bg-[#202E43] text-white font-semibold text-sm border border-[#202E43] flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                  <span>{about.heroSecondaryCta}</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#152033]/80 border border-[#202E43] max-w-md">
                <p className="text-xs text-slate-300 italic">
                  &ldquo;{about.heroQuoteText}&rdquo;
                </p>
                <div className="text-[11px] font-bold text-blue-400 mt-2">
                  &mdash; {SITE_CONFIG.designerName}, {SITE_CONFIG.designerRole}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#202E43] bg-gradient-to-b from-[#18253B] to-[#10192B]">
                  <img
                    src={about.heroImage}
                    alt={`${SITE_CONFIG.designerName} — ${SITE_CONFIG.designerRole}`}
                    className="w-full h-auto object-cover object-top max-h-[520px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10192B] via-transparent to-transparent opacity-40 pointer-events-none" />
                </div>

                <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 text-right pointer-events-none bg-[#10192B]/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#202E43] shadow-lg">
                  <div className="font-heading italic font-extrabold text-sm sm:text-base text-white">
                    {about.heroGreetingPrefix} Results
                  </div>
                  <div className="text-[11px] text-blue-300">
                    {about.heroRoleCallout}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section
        id="founder-story"
        className="py-20 bg-[#F5F7FB] text-slate-900 border-b border-[#DCE3EF]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#DCE3EF] bg-white shadow-xl p-3">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-br from-[#10192B] via-[#152033] to-[#1D2D47] relative flex flex-col items-center justify-center p-8 text-center">
                  {SITE_CONFIG.ownerPhoto ? (
                    <img
                      src={SITE_CONFIG.ownerPhoto}
                      alt={SITE_CONFIG.designerName}
                      className="w-full h-full object-cover object-top absolute inset-0"
                    />
                  ) : (
                    <div className="space-y-5 max-w-xs">
                      <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-2xl shadow-blue-600/30 border border-blue-400/40">
                        <span className="font-heading font-extrabold text-3xl text-white">
                          TS
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-[11px] font-semibold">
                          <Award className="w-3.5 h-3.5" />
                          <span>Multi-Platform Specialist</span>
                        </div>
                        <h3 className="font-heading font-bold text-xl text-white">
                          {SITE_CONFIG.designerName}
                        </h3>
                        <p className="text-xs text-[#AAB7CC] leading-relaxed">
                          Dedicated freelance designer helping brands launch fast, mobile-first websites across Wix, Squarespace, Shopify &amp; WordPress.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 pt-2">
                        {['Wix Studio', 'Squarespace', 'Shopify', 'WordPress'].map(
                          (tag) => (
                            <div
                              key={tag}
                              className="px-3 py-2 rounded-lg bg-[#10192B]/80 border border-[#202E43] text-[11px] font-bold text-slate-200"
                            >
                              {tag}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 bg-[#10192B]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#202E43] text-white pointer-events-none text-left">
                    <span className="text-xs font-bold block">
                      {SITE_CONFIG.designerName}
                    </span>
                    <span className="text-[10px] text-blue-400">
                      {about.storyImageBadgeRole}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-wider">
                {about.storyEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
                {about.storyHeading}
              </h2>

              <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                {SITE_CONFIG.founderStory.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                {about.storyPillars.map((pillar, idx) => {
                  const IconComp = pillarIcons[idx % pillarIcons.length];
                  return (
                    <div key={pillar} className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-800">
                        {pillar}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('/services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{about.storyCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-[#10192B] border-b border-[#202E43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/20">
              {about.philosophyEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              {about.philosophyHeading}{' '}
              <span className="text-blue-500">{about.philosophyHighlight}</span>
            </h2>
            <p className="text-base text-[#AAB7CC]">
              {about.philosophySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.philosophyCards.map((card, idx) => {
              const IconComp = philosophyIcons[idx % philosophyIcons.length];
              return (
                <div
                  key={card.title}
                  className="p-7 rounded-2xl bg-[#152033] border border-[#202E43] shadow-lg flex flex-col justify-between space-y-6 hover:border-blue-500/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-lg text-white">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#AAB7CC] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills & Capabilities */}
      <section className="py-20 bg-[#F5F7FB] text-slate-900 border-b border-[#DCE3EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-wider">
                {about.skillsEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
                {about.skillsHeading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {about.skillsDescription}
              </p>

              <div className="space-y-3.5 pt-2">
                {about.skillsList.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200"
                  >
                    <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-slate-800">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('/portfolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{about.skillsCtaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#DCE3EF] bg-white shadow-xl p-3">
                <img
                  src={about.skillsImage}
                  alt="Editorial Website Craftsmanship"
                  className="w-full h-auto aspect-[16/10] rounded-xl object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Workflow Process */}
      <section className="py-20 bg-[#10192B] border-b border-[#202E43]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/20">
              {about.processEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              {about.processHeading}{' '}
              <span className="text-blue-500">{about.processHighlight}</span>
            </h2>
            <p className="text-base text-[#AAB7CC]">{about.processSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.stepNumber}
                className="p-8 rounded-2xl bg-[#152033] border border-[#202E43] space-y-4 hover:border-blue-500/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-heading font-extrabold text-lg flex items-center justify-center">
                  {idx + 1}
                </div>
                <h3 className="font-heading font-bold text-xl text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#AAB7CC] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
                {about.ctaHeading}
              </h2>
              <p className="text-base sm:text-lg text-blue-100">
                {about.ctaSubtitle}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="px-8 py-4 rounded-full bg-white text-blue-700 hover:bg-slate-100 font-extrabold text-base shadow-2xl active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{about.ctaButtonText}</span>
                <ArrowRight className="w-5 h-5 text-blue-700" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
