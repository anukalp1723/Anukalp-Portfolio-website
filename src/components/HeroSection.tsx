import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import { HERO_CONFIG, PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { ProjectPreviewVisual } from './BentoVisuals';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenContact: () => void;
  onViewWork: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

function getFrameUrl(index: number): string {
  const padded = String(index + 1).padStart(4, '0');
  return `${import.meta.env.BASE_URL}${HERO_CONFIG.frames.folder}/${HERO_CONFIG.frames.prefix}${padded}.${HERO_CONFIG.frames.extension}`;
}

function drawCoverSource(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLVideoElement,
  srcWidth: number,
  srcHeight: number,
  canvasWidth: number,
  canvasHeight: number
) {
  if (!srcWidth || !srcHeight || !canvasWidth || !canvasHeight) return;

  const scale = Math.max(canvasWidth / srcWidth, canvasHeight / srcHeight);
  const drawWidth = srcWidth * scale;
  const drawHeight = srcHeight * scale;
  const offsetX = (canvasWidth - drawWidth) * 0.5;
  // Bias slightly upward on tall/narrow mobile viewports so the head stays framed
  const yBias = canvasHeight > canvasWidth ? 0.25 : 0.42;
  const offsetY = (canvasHeight - drawHeight) * yBias;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(source, offsetX, offsetY, drawWidth, drawHeight);
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenContact,
  onViewWork,
  onSelectProject,
}) => {
  const runwayRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoFallbackRef = useRef<HTMLVideoElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(HERO_CONFIG.frames.totalFrames).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const renderedFrameRef = useRef<number>(-1);
  const useVideoFallbackRef = useRef<boolean>(false);

  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [framesReady, setFramesReady] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const featuredProject =
    PROJECTS.find((p) => p.id === HERO_CONFIG.featuredProjectId) ?? PROJECTS[0];

  // Helper to paint a given frame index (or fallback video) onto the canvas
  const renderFrame = (targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;

    if (useVideoFallbackRef.current && videoFallbackRef.current) {
      const video = videoFallbackRef.current;
      if (video.readyState >= 2) {
        drawCoverSource(ctx, video, video.videoWidth, video.videoHeight, width, height);
      }
      return;
    }

    // Find exact frame, or nearest loaded frame so scrubbing never flickers blank
    let img = framesRef.current[targetIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let delta = 1; delta < HERO_CONFIG.frames.totalFrames; delta++) {
        const prev = targetIndex - delta >= 0 ? framesRef.current[targetIndex - delta] : null;
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next =
          targetIndex + delta < HERO_CONFIG.frames.totalFrames
            ? framesRef.current[targetIndex + delta]
            : null;
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (img && img.complete && img.naturalWidth > 0) {
      drawCoverSource(ctx, img, img.naturalWidth, img.naturalHeight, width, height);
      renderedFrameRef.current = targetIndex;
    }
  };

  // Resize canvas cleanly with devicePixelRatio
  useEffect(() => {
    const syncCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      renderFrame(currentFrameRef.current);
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, []);

  // Preload sequential WebP frames with concurrency + automatic video fallback
  useEffect(() => {
    let cancelled = false;
    const total = HERO_CONFIG.frames.totalFrames;
    let loadedCount = 0;
    let failedCount = 0;

    const loadSingleFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = getFrameUrl(index);

        img.onload = () => {
          if (cancelled) return resolve();
          framesRef.current[index] = img;
          loadedCount += 1;
          setLoadProgress(Math.round((loadedCount / total) * 100));
          if (index === 0 || index === currentFrameRef.current) {
            renderFrame(currentFrameRef.current);
          }
          resolve();
        };

        img.onerror = () => {
          failedCount += 1;
          resolve();
        };
      });

    const activateVideoFallback = () => {
      if (cancelled) return;
      useVideoFallbackRef.current = true;
      const video = document.createElement('video');
      video.src = `${import.meta.env.BASE_URL}${HERO_CONFIG.frames.fallbackVideo}`;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.addEventListener('loadeddata', () => {
        setFramesReady(true);
        setLoadProgress(100);
        renderFrame(currentFrameRef.current);
      });
      videoFallbackRef.current = video;
    };

    const preloadAll = async () => {
      // Load frame 0 and final frame immediately for instant first paint
      await loadSingleFrame(0);
      if (failedCount > 0) {
        activateVideoFallback();
        return;
      }

      const batchSize = 10;
      for (let start = 1; start < total; start += batchSize) {
        if (cancelled) return;
        const batch: Promise<void>[] = [];
        for (let i = start; i < Math.min(start + batchSize, total); i++) {
          batch.push(loadSingleFrame(i));
        }
        await Promise.all(batch);
      }

      if (!cancelled) {
        setFramesReady(true);
      }
    };

    preloadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  // GSAP ScrollTrigger scrub synced with Lenis
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = HERO_CONFIG.frames.totalFrames;

    if (prefersReducedMotion) {
      currentFrameRef.current = total - 1;
      renderFrame(total - 1);
      return;
    }

    const playhead = { frame: 0 };

    const ctx = gsap.context(() => {
      gsap.to(playhead, {
        frame: total - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            setScrollProgress(self.progress);

            if (useVideoFallbackRef.current && videoFallbackRef.current) {
              const video = videoFallbackRef.current;
              if (video.duration && Number.isFinite(video.duration)) {
                video.currentTime = self.progress * video.duration;
                renderFrame(0);
              }
              return;
            }

            const nextFrame = Math.min(total - 1, Math.max(0, Math.round(playhead.frame)));
            if (nextFrame !== currentFrameRef.current) {
              currentFrameRef.current = nextFrame;
              requestAnimationFrame(() => renderFrame(nextFrame));
            }
          },
        },
      });
    }, runway);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={runwayRef}
      className="relative h-[280vh] w-full bg-[#0A0A0A]"
      aria-label="Hero showcase"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#0A0A0A]">
        {/* Glowing burnt-orange circular aura behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-[620px] h-[620px] sm:w-[820px] sm:h-[820px] rounded-full blur-[100px] transition-transform duration-300"
            style={{
              background:
                'radial-gradient(circle, rgba(242,84,27,0.4) 0%, rgba(255,85,0,0.18) 44%, rgba(10,10,10,0) 74%)',
              transform: `scale(${1 + scrollProgress * 0.08})`,
            }}
          />
        </div>

        {/* Scroll-scrubbed Portrait Canvas with scale: 1.06 + vignette mask */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full scale-[1.06] hero-portrait-mask">
            <canvas
              ref={canvasRef}
              className="w-full h-full block"
              aria-label="Anukalp Jain studio portrait turning toward the camera and smiling"
            />
          </div>
        </div>

        {/* Soft edge vignette overlays dissolving portrait studio edges into #0A0A0A */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/60 via-transparent to-[#0A0A0A]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/60"
        />
        {/* Extra corner fade ensuring zero corner artifact */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-56 h-56 bg-[radial-gradient(circle_at_bottom_right,#0A0A0A_30%,transparent_75%)]"
        />

        {/* Foreground Content Overlay */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-12 sm:pb-14 flex flex-col justify-end lg:justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-6 items-end lg:items-center">
            {/* Left Column: Headline, Subtext, Primary & Secondary CTAs */}
            <div className="lg:col-span-5 max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#131313]/85 backdrop-blur-md border border-white/[0.08] px-3 py-1 sm:px-3.5 sm:py-1.5 mb-3.5 sm:mb-5">
                <span className="w-2 h-2 rounded-full bg-[#F2541B] shadow-[0_0_10px_#F2541B]" />
                <span className="text-[11px] sm:text-xs font-medium tracking-wide text-white/90">
                  {HERO_CONFIG.badge}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                {HERO_CONFIG.headline}
              </h1>

              <p className="mt-3 sm:mt-5 text-sm sm:text-base leading-relaxed text-[#9CA3AF] max-w-md line-clamp-3 sm:line-clamp-none">
                {HERO_CONFIG.subtext}
              </p>

              <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#FF5500] text-white px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-semibold shadow-[0_0_32px_rgba(242,84,27,0.4)] hover:shadow-[0_0_40px_rgba(255,85,0,0.55)] transition-all duration-200 cursor-pointer"
                >
                  <span>{HERO_CONFIG.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onViewWork}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#171717]/90 hover:bg-[#202020] backdrop-blur-md text-white border border-white/[0.1] hover:border-white/25 px-5 py-3 sm:px-6 sm:py-3.5 text-sm font-medium transition-all duration-200 cursor-pointer"
                >
                  <span>{HERO_CONFIG.secondaryCta}</span>
                  <Play className="w-3.5 h-3.5 fill-current text-[#F2541B]" />
                </button>
              </div>
            </div>

            {/* Center Spacer keeping the portrait unobstructed */}
            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

            {/* Right Column: Floating Status Pill + Featured Work Glass Card */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-full max-w-sm flex flex-col items-start lg:items-end gap-2.5 sm:gap-3">
                {/* Top Status Pill */}
                <div className="inline-flex items-center gap-2 rounded-full bg-[#131313]/85 backdrop-blur-md border border-white/[0.08] px-3.5 py-1.5 shadow-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F2541B] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F2541B]" />
                  </span>
                  <span className="text-xs font-medium text-white/90">
                    {HERO_CONFIG.featuredStatusLabel}
                  </span>
                </div>

                {/* Translucent Featured Work Card */}
                <div className="w-full rounded-[20px] bg-[#131313]/75 backdrop-blur-md border border-white/[0.08] p-3.5 sm:p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)] hover:border-[#F2541B]/40 transition-colors">
                  <div className="hidden sm:block">
                    <ProjectPreviewVisual variant={featuredProject.previewVariant} compact />
                  </div>

                  <div className="sm:mt-3.5 flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-sm sm:text-base font-semibold text-white tracking-tight">
                        {featuredProject.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF] line-clamp-2">
                        {featuredProject.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 sm:pt-3 border-t border-white/[0.08] flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#9CA3AF]">
                      {featuredProject.metrics[0].value} • {featuredProject.metrics[1].value}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(featuredProject)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#F2541B] hover:text-[#FF5500] transition-colors cursor-pointer"
                    >
                      <span>View case</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Minimal Frame Preload Bar + Scroll Prompt */}
        <div className="pointer-events-none absolute bottom-4 inset-x-0 z-20 flex flex-col items-center gap-2 px-5">
          {!framesReady && (
            <div className="flex items-center gap-3 rounded-full bg-[#131313]/90 backdrop-blur-md border border-white/[0.08] px-3.5 py-1.5">
              <span className="text-[11px] font-mono text-[#9CA3AF]">
                Loading sequence {loadProgress}%
              </span>
              <div className="w-24 h-1 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#F2541B] transition-all duration-150"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}

          {framesReady && scrollProgress < 0.85 && (
            <div
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF]/80 transition-opacity duration-300"
              style={{ opacity: Math.max(0, 1 - scrollProgress * 1.4) }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B]" />
              <span>Scroll to interact</span>
              <span className="font-mono text-white/60">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
