import React from 'react';
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Twitter,
  Youtube,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenContact }) => {
  const year = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (path.startsWith('/#')) {
      const id = path.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        onNavigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
      return;
    }
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A101D] text-slate-400 border-t border-[#202E43]/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 19V5L12 13L20 5V19"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl tracking-tight text-white block">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-blue-400 block -mt-1">
                  {SITE_CONFIG.brandSubtext}
                </span>
              </div>
            </div>

            <p className="text-white font-medium text-base">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="text-sm text-[#AAB7CC] max-w-sm">
              {SITE_CONFIG.footer.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 group"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{SITE_CONFIG.contactEmail}</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 group"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Chat</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-slate-300">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="text-[#AAB7CC] hover:text-white transition-colors"
                >
                  {SITE_CONFIG.navigation.homeLabel} — Website Design Overview
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLinkClick(e, '/services')}
                  className="text-[#AAB7CC] hover:text-white transition-colors"
                >
                  {SITE_CONFIG.navigation.servicesLabel} — Wix, Squarespace, Shopify &amp; WordPress
                </a>
              </li>
              <li>
                <a
                  href="/portfolio"
                  onClick={(e) => handleLinkClick(e, '/portfolio')}
                  className="text-[#AAB7CC] hover:text-white transition-colors"
                >
                  {SITE_CONFIG.navigation.portfolioLabel} — Selected Client Projects
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLinkClick(e, '/about')}
                  className="text-[#AAB7CC] hover:text-white transition-colors"
                >
                  {SITE_CONFIG.navigation.aboutLabel} — Process &amp; Background
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleLinkClick(e, '/#faq')}
                  className="text-[#AAB7CC] hover:text-white transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-slate-300">
              Connect With Me
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-[#202E43]/80 hover:bg-emerald-600/80 text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
                title="Message on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-[#202E43]/80 hover:bg-blue-600/80 text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-[#202E43]/80 hover:bg-pink-600/80 text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-[#202E43]/80 hover:bg-red-600/80 text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.socials.x}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-[#202E43]/80 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
                aria-label="X / Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="px-4 py-2 rounded-lg bg-blue-600/15 border border-blue-500/30 hover:bg-blue-600 text-blue-400 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Book a Free Discovery Call
              </button>
            </div>

            <div className="pt-1">
              <span className="text-xs text-slate-500 block">
                {SITE_CONFIG.footer.specialtyPrimary}
              </span>
              <span className="text-xs text-slate-500 block mt-1">
                {SITE_CONFIG.footer.specialtySecondary}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#202E43]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {year} {SITE_CONFIG.footer.copyrightText}
          </p>
          <div className="flex items-center gap-4">
            <span>{SITE_CONFIG.footer.foundedByText}</span>
            <span>&middot;</span>
            <span>{SITE_CONFIG.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
