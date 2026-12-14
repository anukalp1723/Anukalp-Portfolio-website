import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  EXPERTISE_ITEMS,
  SITE_CONFIG,
  TECH_STACK,
  type ExpertiseItem,
  type ProjectCaseStudy,
} from '../data/portfolio';
import { ProjectPreviewVisual } from './BentoVisuals';

interface ModalShellProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ onClose, title, children }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#131313] border border-white/[0.1] p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#1C1C1C] border border-white/[0.08] flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#F2541B] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
};

export const ProjectCaseModal: React.FC<{
  project: ProjectCaseStudy | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <ModalShell onClose={onClose} title={project.title}>
      <div className="pr-10">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <span className="eyebrow-label">{project.category}</span>
          <span className="text-xs font-mono text-[#9CA3AF]">• {project.year}</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">{project.summary}</p>
      </div>

      <div className="mt-6">
        <ProjectPreviewVisual variant={project.previewVariant} />
      </div>

      {/* Metrics Strip */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {project.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl bg-[#171717] border border-white/[0.08] p-3.5 text-center"
          >
            <p className="font-display text-lg sm:text-xl font-bold text-[#F2541B]">{m.value}</p>
            <p className="mt-1 text-[11px] font-medium text-[#9CA3AF]">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Problem & Architecture */}
      <div className="mt-6 space-y-4">
        <div className="rounded-2xl bg-[#0D0D0D] border border-white/[0.06] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-1.5">
            Challenge
          </p>
          <p className="text-sm leading-relaxed text-[#9CA3AF]">{project.problem}</p>
        </div>

        <div className="rounded-2xl bg-[#0D0D0D] border border-white/[0.06] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-1.5">
            System Architecture
          </p>
          <p className="text-sm leading-relaxed text-[#9CA3AF]">{project.architecture}</p>
        </div>
      </div>

      {/* Tech Stack Tags */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] mb-2.5">
          Technologies Used
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-[#171717] border border-white/[0.08] text-xs font-mono text-white/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#FF5500] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>View Repository</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] hover:bg-[#222222] text-white border border-white/[0.1] px-5 py-2.5 text-sm font-medium transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#F2541B]" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </ModalShell>
  );
};

export const ExpertiseModal: React.FC<{
  item: ExpertiseItem | null;
  showAllSkills: boolean;
  onClose: () => void;
  onSelectItem: (item: ExpertiseItem) => void;
}> = ({ item, showAllSkills, onClose, onSelectItem }) => {
  if (!item && !showAllSkills) return null;

  return (
    <ModalShell
      onClose={onClose}
      title={item ? item.title : 'Engineering Skills & Capabilities'}
    >
      {item ? (
        <div>
          <div className="pr-10">
            <span className="eyebrow-label">CAPABILITY {item.number}</span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{item.summary}</p>
          </div>

          <div className="mt-6 rounded-2xl bg-[#0D0D0D] border border-white/[0.06] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-3">
              Key Engineering Deliverables
            </p>
            <ul className="space-y-2.5">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B] mt-2 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-2xl bg-[#171717] border border-white/[0.08] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F2541B] mb-1.5">
              Architectural Principle
            </p>
            <p className="text-sm leading-relaxed text-white/90">{item.architectureNote}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {item.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 rounded-full bg-[#171717] border border-white/[0.08] text-xs font-mono text-white"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="pr-10">
            <span className="eyebrow-label">FULL SKILL MATRIX</span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
              Core Engineering Capabilities
            </h3>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Select any capability pillar below to inspect architectural patterns and production
              tooling.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EXPERTISE_ITEMS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectItem(pillar)}
                className="text-left rounded-2xl bg-[#171717] border border-white/[0.08] hover:border-[#F2541B]/50 p-4 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#F2541B]">{pillar.number}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#F2541B]" />
                </div>
                <p className="mt-2 font-display font-semibold text-white">{pillar.title}</p>
                <p className="mt-1 text-xs text-[#9CA3AF]">{pillar.tools.join(' · ')}</p>
              </button>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/[0.08]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] mb-3">
              Core Platforms
            </p>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((t) => (
                <span
                  key={t.id}
                  className="px-3 py-1 rounded-full bg-[#0D0D0D] border border-white/[0.08] text-xs text-white/90"
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
};

export const ContactModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <ModalShell onClose={handleResetAndClose} title="Contact Anukalp Jain">
      <div className="pr-10">
        <span className="eyebrow-label">GET IN TOUCH</span>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
          Let&apos;s build something impactful
        </h3>
        <p className="mt-2 text-sm text-[#9CA3AF]">
          Reach out directly by email or phone, connect on LinkedIn/GitHub, or drop a quick note
          below.
        </p>
      </div>

      {/* Direct Contact Cards (Email + Phone) */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#171717] border border-white/[0.08] p-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#F2541B]/15 text-[#F2541B] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-[#9CA3AF]">Email</p>
              <a
                href={SITE_CONFIG.social.email}
                className="block truncate text-xs sm:text-sm font-medium text-white font-mono hover:text-[#F2541B] transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(SITE_CONFIG.email, 'email')}
            aria-label="Copy email address"
            className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#0A0A0A] hover:bg-[#222222] border border-white/[0.1] px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors cursor-pointer"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#F2541B]" />
            )}
          </button>
        </div>

        <div className="rounded-2xl bg-[#171717] border border-white/[0.08] p-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#F2541B]/15 text-[#F2541B] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-[#9CA3AF]">Phone</p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="block truncate text-xs sm:text-sm font-medium text-white font-mono hover:text-[#F2541B] transition-colors"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(SITE_CONFIG.phone, 'phone')}
            aria-label="Copy phone number"
            className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#0A0A0A] hover:bg-[#222222] border border-white/[0.1] px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors cursor-pointer"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#F2541B]" />
            )}
          </button>
        </div>
      </div>

      {/* Location + Social Profiles */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D] border border-white/[0.08] px-3 py-1.5 text-xs text-[#9CA3AF]">
          <MapPin className="w-3.5 h-3.5 text-[#F2541B]" />
          <span>{SITE_CONFIG.location}</span>
        </span>
        <a
          href={SITE_CONFIG.social.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D] hover:bg-[#1A1A1A] border border-white/[0.08] hover:border-[#F2541B]/45 px-3 py-1.5 text-xs text-white/90 transition-colors"
        >
          <Linkedin className="w-3.5 h-3.5 text-[#F2541B]" />
          <span>LinkedIn</span>
          <ArrowUpRight className="w-3 h-3 opacity-60" />
        </a>
        <a
          href={SITE_CONFIG.social.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D] hover:bg-[#1A1A1A] border border-white/[0.08] hover:border-[#F2541B]/45 px-3 py-1.5 text-xs text-white/90 transition-colors"
        >
          <Github className="w-3.5 h-3.5 text-[#F2541B]" />
          <span>GitHub</span>
          <ArrowUpRight className="w-3 h-3 opacity-60" />
        </a>
      </div>

      {submitted ? (
        <div className="mt-6 rounded-2xl bg-[#0D0D0D] border border-[#F2541B]/40 p-6 text-center">
          <div className="w-11 h-11 rounded-full bg-[#F2541B]/20 text-[#F2541B] flex items-center justify-center mx-auto mb-3">
            <Check className="w-5 h-5" />
          </div>
          <h4 className="font-display text-lg font-semibold text-white">Message ready!</h4>
          <p className="mt-1.5 text-sm text-[#9CA3AF]">
            Thanks, {name}. You can also launch your mail client directly or copy{' '}
            <span className="text-white font-mono">{SITE_CONFIG.email}</span>.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                `Portfolio Inquiry from ${name}`
              )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#FF5500] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Open Mail Client</span>
            </a>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="rounded-full bg-[#171717] border border-white/[0.1] px-5 py-2.5 text-sm text-white hover:border-white/25 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-xl bg-[#0D0D0D] border border-white/[0.1] focus:border-[#F2541B] focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-white/30"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full rounded-xl bg-[#0D0D0D] border border-white/[0.1] focus:border-[#F2541B] focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-white/30"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
              Project or Role Details
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the system, team, or role you're building..."
              className="w-full rounded-xl bg-[#0D0D0D] border border-white/[0.1] focus:border-[#F2541B] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/30 resize-none"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#FF5500] text-white px-6 py-3 text-sm font-semibold shadow-[0_0_24px_rgba(242,84,27,0.35)] transition-colors cursor-pointer"
            >
              <span>Send Message</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
};
