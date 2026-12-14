import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_COLUMNS, FOOTER_CTA, SITE_CONFIG } from '../data/portfolio';

interface FooterSectionProps {
  onOpenContact: () => void;
  onNavigate: (href: string) => void;
  onOpenFeatured: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenContact,
  onNavigate,
  onOpenFeatured,
}) => {
  return (
    <footer id="contact" className="border-t border-white/[0.08] bg-[#0A0A0A]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/[0.08]">
          {/* Left CTA Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-xl bg-[#F2541B] flex items-center justify-center shadow-[0_0_24px_rgba(242,84,27,0.4)]">
                <span className="font-display font-extrabold text-sm text-white">
                  {SITE_CONFIG.monogram}
                </span>
              </span>
              <div>
                <p className="font-display font-semibold text-white leading-tight">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-xs text-[#9CA3AF]">
                  {SITE_CONFIG.role} • {SITE_CONFIG.location}
                </p>
              </div>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.1] text-white max-w-md">
              {FOOTER_CTA.headline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] max-w-md">
              {FOOTER_CTA.subtext}
            </p>

            {/* Direct Contact Pills */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.social.email}
                className="inline-flex items-center gap-2 rounded-full bg-[#131313] hover:bg-[#1A1A1A] border border-white/[0.08] hover:border-[#F2541B]/50 px-3.5 py-2 text-xs font-mono text-white/90 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#F2541B]" />
                <span>{SITE_CONFIG.email}</span>
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#131313] hover:bg-[#1A1A1A] border border-white/[0.08] hover:border-[#F2541B]/50 px-3.5 py-2 text-xs font-mono text-white/90 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F2541B]" />
                <span>{SITE_CONFIG.phone}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#131313] border border-white/[0.08] px-3.5 py-2 text-xs text-[#9CA3AF]">
                <MapPin className="w-3.5 h-3.5 text-[#F2541B]" />
                <span>{SITE_CONFIG.location}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#FF5500] text-white px-6 py-3.5 text-sm font-semibold shadow-[0_0_32px_rgba(242,84,27,0.38)] transition-all cursor-pointer"
            >
              <span>{FOOTER_CTA.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right 4 Structured Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-4">
                  {col.heading}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.action === 'contact' ? (
                        <button
                          type="button"
                          onClick={onOpenContact}
                          className="text-sm text-[#9CA3AF] hover:text-[#F2541B] transition-colors text-left cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : link.action === 'featured' ? (
                        <button
                          type="button"
                          onClick={onOpenFeatured}
                          className="text-sm text-[#9CA3AF] hover:text-[#F2541B] transition-colors text-left cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-[#F2541B] transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                        </a>
                      ) : (
                        <a
                          href={link.href}
                          onClick={(e) => {
                            if (link.href.startsWith('#')) {
                              e.preventDefault();
                              onNavigate(link.href);
                            }
                          }}
                          className="text-sm text-[#9CA3AF] hover:text-[#F2541B] transition-colors"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B]" />
            <span>{SITE_CONFIG.availability}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
