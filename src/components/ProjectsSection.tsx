import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, PROJECTS_HEADER, type ProjectCaseStudy } from '../data/portfolio';
import { ProjectPreviewVisual } from './BentoVisuals';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const CATEGORIES = [
  'All',
  'Distributed Systems',
  'GenAI & LLM',
  'Full-Stack',
  'Hackathons',
] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [pageOffset, setPageOffset] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const pageSize = 4;
  const maxOffset = Math.max(0, filteredProjects.length - pageSize);
  const clampedOffset = Math.min(pageOffset, maxOffset);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(clampedOffset, clampedOffset + pageSize);

  const handleCategoryChange = (category: (typeof CATEGORIES)[number]) => {
    setActiveCategory(category);
    setPageOffset(0);
  };

  const handlePrev = () => {
    setShowAll(false);
    setPageOffset((prev) => (prev <= 0 ? maxOffset : prev - 1));
  };

  const handleNext = () => {
    setShowAll(false);
    setPageOffset((prev) => (prev >= maxOffset ? 0 : prev + 1));
  };

  return (
    <section id="projects" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-24 sm:pb-28">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="eyebrow-label mb-3">{PROJECTS_HEADER.eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] text-white">
            {PROJECTS_HEADER.headline}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#F2541B] transition-colors cursor-pointer"
          >
            <span>{showAll ? 'Show carousel view' : PROJECTS_HEADER.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 text-[#F2541B]" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous projects"
              disabled={filteredProjects.length <= pageSize && !showAll}
              className="w-10 h-10 rounded-full bg-[#131313] border border-white/[0.08] flex items-center justify-center text-white hover:border-[#F2541B] hover:text-[#F2541B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next projects"
              disabled={filteredProjects.length <= pageSize && !showAll}
              className="w-10 h-10 rounded-full bg-[#131313] border border-white/[0.08] flex items-center justify-center text-white hover:border-[#F2541B] hover:text-[#F2541B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-[#F2541B] text-white shadow-[0_0_20px_rgba(242,84,27,0.35)]'
                  : 'bg-[#131313] text-[#9CA3AF] border border-white/[0.08] hover:text-white hover:border-white/20'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 4-Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="surface-card group p-5 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:bg-[#171717] hover:border-[#F2541B]/45 hover:-translate-y-1"
          >
            <div>
              <ProjectPreviewVisual variant={project.previewVariant} />

              <div className="mt-5">
                <p className="text-xs font-medium text-[#F2541B]">{project.subtitle}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white tracking-tight group-hover:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF] line-clamp-2">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 2).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-[#9CA3AF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full bg-[#F2541B] group-hover:bg-[#FF5500] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-[0_0_20px_rgba(242,84,27,0.35)]"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
