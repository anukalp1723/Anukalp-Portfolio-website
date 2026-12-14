import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ENGINEERING_QUOTE,
  EXPERTISE_HEADER,
  EXPERTISE_ITEMS,
  type ExpertiseItem,
} from '../data/portfolio';
import { ExpertiseVisual } from './BentoVisuals';

interface ExpertiseSectionProps {
  onSelectExpertise: (item: ExpertiseItem) => void;
  onExploreAll: () => void;
}

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({
  onSelectExpertise,
  onExploreAll,
}) => {
  return (
    <section id="expertise" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-28">
      {/* Section Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="eyebrow-label mb-3">{EXPERTISE_HEADER.eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-white">
            {EXPERTISE_HEADER.headline}
          </h2>
        </div>

        <div className="max-w-sm flex flex-col items-start lg:items-end gap-4">
          <p className="text-sm leading-relaxed text-[#9CA3AF] lg:text-right">
            {EXPERTISE_HEADER.overview}
          </p>
          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#F2541B] transition-colors cursor-pointer"
          >
            <span>{EXPERTISE_HEADER.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 text-[#F2541B]" />
          </button>
        </div>
      </div>

      {/* 3x2 Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {EXPERTISE_ITEMS.map((item) => (
          <article
            key={item.id}
            className="surface-card group p-6 flex flex-col justify-between transition-all duration-300 hover:bg-[#171717] hover:border-white/[0.16] hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-[#F2541B]">
                  {item.number}
                </span>
                <span className="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider">
                  {item.tools.slice(0, 2).join(' · ')}
                </span>
              </div>

              <div className="rounded-2xl bg-[#0D0D0D] border border-white/[0.06] px-2 py-2 mb-5 overflow-hidden">
                <ExpertiseVisual type={item.visualType} />
              </div>

              <h3 className="font-display text-xl font-semibold text-white tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{item.summary}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectExpertise(item)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#F2541B] transition-colors cursor-pointer"
              >
                <span>Learn more</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </article>
        ))}

        {/* Card 06 (Bottom-Right Highlight): Solid Burnt-Orange Quote Card */}
        <article className="rounded-[20px] bg-[#F2541B] p-7 sm:p-8 flex flex-col justify-between text-white shadow-[0_24px_60px_rgba(242,84,27,0.28)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#FF5500] opacity-60 blur-2xl"
          />

          <div className="relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-6">
              <span className="font-display text-3xl leading-none font-bold text-white translate-y-1">
                &ldquo;
              </span>
            </div>

            <blockquote className="font-display text-xl sm:text-[1.35rem] font-semibold leading-snug tracking-tight text-white">
              {ENGINEERING_QUOTE.quote}
            </blockquote>
          </div>

          <div className="relative z-10 mt-8 pt-4 border-t border-white/20 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">{ENGINEERING_QUOTE.attribution}</p>
              <p className="text-xs text-white/80">{ENGINEERING_QUOTE.role}</p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-white/85">06</span>
          </div>
        </article>
      </div>
    </section>
  );
};
