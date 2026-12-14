import React from 'react';
import { METRICS } from '../data/portfolio';

export const MetricsBar: React.FC = () => {
  return (
    <section id="about" className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 -mt-6 sm:-mt-10">
      <div className="surface-card overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="group p-6 sm:p-8 transition-colors hover:bg-[#171717]/80"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white group-hover:text-[#F2541B] transition-colors">
                  {metric.value}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-white/95">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
