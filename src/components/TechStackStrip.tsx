import React, { useState } from 'react';
import { TECH_STACK, type TechPlatformItem } from '../data/portfolio';

const STACK_CATEGORIES = [
  'All',
  'GenAI & Backend',
  'Frontend',
  'Data & Caching',
  'Cloud & Quality',
] as const;

const TechIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M8 17c-2.2 0-3.5.7-3.5 1.6 0 1 2 1.9 6.5 1.9s6.5-.9 6.5-1.9c0-.7-.9-1.2-2.4-1.5" />
          <path d="M7.5 13.5c0 1.4 2 2.2 4.5 2.2s4.5-.8 4.5-2.2c0-1-.9-1.7-2-2.2" />
          <path d="M12.5 3.5c1.5 1.6-1.5 2.8 0 4.5M9.5 5c1 1.1-1 2 0 3.2" strokeLinecap="round" />
        </svg>
      );
    case 'springboot':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 8v8M8.5 12h7" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h5v1.5H6.5C4.5 10.5 3 12 3 14.5S4.5 18 6.5 18H8v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.5 0 2.5-1 2.5-2.5V6.5C17.5 4.2 15.5 3 12 3z" />
          <path d="M12 21c3 0 4.5-1.2 4.5-3.5V15h-5v-1.5h6c2 0 3.5-1.5 3.5-4S19.5 6 17.5 6H16" />
          <circle cx="10" cy="6" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'langchain':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M9.5 14.5l-2 2a3 3 0 0 1-4.2-4.2l3-3a3 3 0 0 1 4.2 0" strokeLinecap="round" />
          <path d="M14.5 9.5l2-2a3 3 0 0 1 4.2 4.2l-3 3a3 3 0 0 1-4.2 0" strokeLinecap="round" />
          <path d="M9.5 14.5l5-5" strokeLinecap="round" />
        </svg>
      );
    case 'openapi':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9 9.5L6.5 12 9 14.5M15 9.5l2.5 2.5-2.5 2.5M13 8.5l-2 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'oauth':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" />
          <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
          <circle cx="12" cy="15.2" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'angular':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3l8.5 3-1.3 11.2L12 21l-7.2-3.8L3.5 6 12 3z" />
          <path d="M8.8 15.5L12 8l3.2 7.5M9.8 13.5h4.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8 10.5h4.5M10.25 10.5V16M14.5 15.2c.4.5 1 .8 1.8.8 1 0 1.7-.5 1.7-1.3 0-.8-.6-1.1-1.6-1.4-.9-.3-1.5-.6-1.5-1.4 0-.8.7-1.4 1.6-1.4.7 0 1.3.2 1.7.7" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M10.5 10.5V15c0 1-.6 1.5-1.6 1.5-.6 0-1.1-.2-1.4-.6M13.5 15.3c.4.5 1 .7 1.8.7 1 0 1.7-.5 1.7-1.3 0-.8-.7-1.1-1.6-1.4-.9-.3-1.5-.6-1.5-1.4 0-.7.6-1.3 1.5-1.3.7 0 1.2.2 1.6.6" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M6 10c1-3 3.2-4 6-3.5 2 .4 3 1.8 4 2.5 1.5 1 2.8.8 4-.8-1 3-3.2 4-6 3.5-2-.4-3-1.8-4-2.5C8.5 8.2 7.2 8.4 6 10z" strokeLinejoin="round" />
          <path d="M4 16c1-3 3.2-4 6-3.5 2 .4 3 1.8 4 2.5 1.5 1 2.8.8 4-.8-1 3-3.2 4-6 3.5-2-.4-3-1.8-4-2.5-1.5-1-2.8-.8-4 .8z" strokeLinejoin="round" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <ellipse cx="12" cy="7" rx="7.5" ry="3" />
          <path d="M4.5 7v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V7" />
          <path d="M4.5 12v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
          <path d="M5 6.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11" />
          <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3c3.5 3.6 5.2 6.8 5.2 10.2 0 3.2-2 5.7-5.2 7.3-3.2-1.6-5.2-4.1-5.2-7.3C6.8 9.8 8.5 6.6 12 3z" />
          <path d="M12 8v12.5" strokeLinecap="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M6 17.5L8.2 4.8a.6.6 0 0 1 1.1-.2l3.1 5.6 3.4-3.4a.6.6 0 0 1 1 .3L18.5 17.5 12 21l-6-3.5z" strokeLinejoin="round" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M6.5 14.5h11a3.5 3.5 0 0 0 .5-6.95A5 5 0 0 0 8.2 6.5a4 4 0 0 0-1.7 8z" />
          <path d="M5 18c4.5 2.2 9.5 2.2 14 0" strokeLinecap="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 13h14c.8 0 1.5-.4 2-1 .8.4 1.5.3 2-.2-.5-.8-1.4-1.2-2.2-1-.2-.8-.7-1.4-1.3-1.8-.5.7-.5 1.5 0 2.2H4v1.8z" />
          <path d="M6 10h2.5v2H6zM9.5 10H12v2H9.5zM13 10h2.5v2H13zM9.5 7H12v2H9.5z" />
          <path d="M3.5 14.5c.8 3.2 3.8 5 8 5 4.8 0 8-2.4 8.5-6" strokeLinecap="round" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <polygon points="12 3 19.5 7.5 19.5 16.5 12 21 4.5 16.5 4.5 7.5" />
          <circle cx="12" cy="12" r="2.6" />
          <path d="M12 3v6.4M19.5 7.5l-5.2 3M19.5 16.5l-5.2-3M12 21v-6.4M4.5 16.5l5.2-3M4.5 7.5l5.2 3" />
        </svg>
      );
    case 'githubactions':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="6.5" cy="6.5" r="2.2" />
          <circle cx="6.5" cy="17.5" r="2.2" />
          <circle cx="17.5" cy="12" r="2.2" />
          <path d="M6.5 8.7v6.6M8.7 6.8c3.2.5 5.4 2 6.8 3.8M8.7 17.2c3.2-.5 5.4-2 6.8-3.8" strokeLinecap="round" />
        </svg>
      );
    case 'sonarqube':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M4.5 18.5A12 12 0 0 1 16.5 6.5" strokeLinecap="round" />
          <path d="M8.5 18.5a8 8 0 0 1 8-8" strokeLinecap="round" />
          <path d="M12.5 18.5a4 4 0 0 1 4-4" strokeLinecap="round" />
          <circle cx="17.5" cy="17.5" r="1.3" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="8.5" />
        </svg>
      );
  }
};

export const TechStackStrip: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<(typeof STACK_CATEGORIES)[number]>('All');

  const items: TechPlatformItem[] =
    activeCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  return (
    <section id="stack" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-24 sm:pb-28">
      <div className="surface-card px-6 sm:px-10 py-8 sm:py-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <p className="eyebrow-label">CORE TECHNOLOGIES &amp; PLATFORMS</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Full-stack, GenAI &amp; cloud engineering toolkit
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {STACK_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#F2541B] text-white shadow-[0_0_20px_rgba(242,84,27,0.35)]'
                      : 'bg-[#0D0D0D] text-[#9CA3AF] border border-white/[0.08] hover:text-white hover:border-white/20'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {items.map((tech) => (
            <div
              key={tech.id}
              className="group flex flex-col items-center justify-center gap-2 rounded-2xl bg-[#0D0D0D] border border-white/[0.06] px-3 py-4 text-[#9CA3AF] hover:text-white hover:border-[#F2541B]/45 hover:bg-[#171717] transition-all duration-200"
            >
              <span className="text-[#9CA3AF] group-hover:text-[#F2541B] transition-colors">
                <TechIcon id={tech.id} />
              </span>
              <span className="text-xs font-medium tracking-tight text-center text-white/90">
                {tech.name}
              </span>
              <span className="text-[10px] font-mono text-[#9CA3AF]/75">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
