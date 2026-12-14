import React from 'react';
import type { ExpertiseItem, ProjectCaseStudy } from '../data/portfolio';

export const ExpertiseVisual: React.FC<{ type: ExpertiseItem['visualType'] }> = ({ type }) => {
  switch (type) {
    case 'microservices':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-32" aria-hidden="true">
          <defs>
            <linearGradient id="msGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF5500" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F2541B" stopOpacity="0.1" />
            </linearGradient>
            <radialGradient id="msOrb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F2541B" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#F2541B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="70" r="65" fill="url(#msOrb)" />
          <path
            d="M42 70 C 90 28, 125 28, 160 70 C 195 112, 230 112, 278 70"
            fill="none"
            stroke="url(#msGlow)"
            strokeWidth="2"
          />
          <path
            d="M42 70 C 90 112, 125 112, 160 70 C 195 28, 230 28, 278 70"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          {[
            { cx: 52, cy: 70, r: 10 },
            { cx: 160, cy: 70, r: 15 },
            { cx: 268, cy: 70, r: 10 },
          ].map((node, idx) => (
            <g key={idx}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill="#171717"
                stroke={idx === 1 ? '#F2541B' : 'rgba(255,255,255,0.22)'}
                strokeWidth="1.5"
              />
              <circle cx={node.cx} cy={node.cy} r={3.5} fill="#F2541B" />
            </g>
          ))}
        </svg>
      );

    case 'fullstack':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-32" aria-hidden="true">
          <defs>
            <linearGradient id="fsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2541B" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F2541B" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect
            x="38"
            y="24"
            width="165"
            height="92"
            rx="10"
            fill="#111111"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle cx="52" cy="37" r="2.5" fill="#F2541B" />
          <circle cx="62" cy="37" r="2.5" fill="rgba(255,255,255,0.2)" />
          <circle cx="72" cy="37" r="2.5" fill="rgba(255,255,255,0.2)" />
          <rect x="50" y="50" width="84" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
          <rect x="50" y="65" width="128" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect x="50" y="78" width="102" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect
            x="148"
            y="42"
            width="134"
            height="78"
            rx="12"
            fill="#191919"
            stroke="#F2541B"
            strokeOpacity="0.6"
          />
          <rect x="162" y="56" width="106" height="32" rx="6" fill="url(#fsGrad)" />
          <path
            d="M168 80 L188 68 L206 75 L228 60 L260 72"
            fill="none"
            stroke="#FF5500"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="162" y="96" width="48" height="10" rx="5" fill="#F2541B" />
        </svg>
      );

    case 'cloud':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-32" aria-hidden="true">
          <defs>
            <radialGradient id="cloudOrb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5500" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FF5500" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="70" r="62" fill="url(#cloudOrb)" />
          <g stroke="rgba(255,255,255,0.12)" fill="none">
            <ellipse cx="160" cy="70" rx="102" ry="34" />
            <ellipse cx="160" cy="70" rx="66" ry="22" stroke="#F2541B" strokeOpacity="0.65" />
          </g>
          {[
            { x: 102, y: 44 },
            { x: 204, y: 44 },
            { x: 152, y: 62 },
            { x: 102, y: 84 },
            { x: 204, y: 84 },
          ].map((pos, i) => (
            <rect
              key={i}
              x={pos.x - 14}
              y={pos.y - 10}
              width="28"
              height="20"
              rx="5"
              fill={i === 2 ? '#F2541B' : '#171717'}
              stroke={i === 2 ? '#FF5500' : 'rgba(255,255,255,0.22)'}
            />
          ))}
        </svg>
      );

    case 'caching':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-32" aria-hidden="true">
          <defs>
            <linearGradient id="speedTrail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F2541B" stopOpacity="0" />
              <stop offset="65%" stopColor="#F2541B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          {[32, 54, 76, 98].map((y, idx) => (
            <g key={y}>
              <line
                x1="36"
                y1={y}
                x2="284"
                y2={y}
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1.5"
              />
              <line
                x1={56 + idx * 18}
                y1={y}
                x2={210 + idx * 18}
                y2={y}
                stroke="url(#speedTrail)"
                strokeWidth={idx === 1 ? '3' : '2'}
                strokeLinecap="round"
              />
              <circle cx={210 + idx * 18} cy={y} r="3.5" fill="#FF5500" />
            </g>
          ))}
        </svg>
      );

    case 'architecture':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-32" aria-hidden="true">
          <defs>
            <linearGradient id="archStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF5500" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.18)" />
            </linearGradient>
          </defs>
          <polygon
            points="160,18 228,48 228,96 160,124 92,96 92,48"
            fill="rgba(242,84,27,0.06)"
            stroke="url(#archStroke)"
            strokeWidth="1.5"
          />
          <polygon
            points="160,36 204,56 204,88 160,108 116,88 116,56"
            fill="#141414"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.2"
          />
          <line x1="160" y1="18" x2="160" y2="124" stroke="rgba(255,255,255,0.08)" />
          <line x1="92" y1="48" x2="228" y2="96" stroke="rgba(242,84,27,0.28)" />
          <line x1="228" y1="48" x2="92" y2="96" stroke="rgba(242,84,27,0.28)" />
          <circle cx="160" cy="72" r="7" fill="#F2541B" />
        </svg>
      );
  }
};

export const ProjectPreviewVisual: React.FC<{
  variant: ProjectCaseStudy['previewVariant'];
  compact?: boolean;
}> = ({ variant, compact = false }) => {
  const heightClass = compact ? 'h-24' : 'h-44';

  switch (variant) {
    case 'gateway':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-[#0D0D0D] border border-white/[0.06] p-3 flex flex-col justify-between`}
        >
          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#F2541B]/20 blur-2xl" />
          <div className="flex items-center justify-between text-[10px] text-[#9CA3AF] font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B]" />
              RZS MICROSERVICES
            </span>
            <span className="text-white/80">500K+ REQ/DAY</span>
          </div>
          <svg viewBox="0 0 260 72" className="w-full h-14" aria-hidden="true">
            <path
              d="M8 52 Q 45 48, 72 28 T 136 32 T 198 16 T 252 24"
              fill="none"
              stroke="#F2541B"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M8 58 Q 52 54, 92 46 T 165 44 T 252 38"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle cx="198" cy="16" r="4" fill="#FF5500" />
          </svg>
          {!compact && (
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#9CA3AF]">
              <span className="px-2 py-0.5 rounded bg-white/[0.05] text-white/80">-30% peak latency</span>
              <span className="px-2 py-0.5 rounded bg-[#F2541B]/15 text-[#F2541B]">Redis/Valkey</span>
            </div>
          )}
        </div>
      );

    case 'ledger':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-[#0D0D0D] border border-white/[0.06] p-3.5 flex flex-col justify-between`}
        >
          <div className="absolute left-1/2 -bottom-10 w-36 h-28 rounded-full bg-[#F2541B]/15 blur-2xl" />
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
            <span>BOOKING ENGINE</span>
            <span className="text-[#F2541B]">SIH FINALIST</span>
          </div>
          <div className="space-y-1.5 my-1">
            {[
              { w: 'w-4/5', val: 'LIVE TRACKING', active: true },
              { w: 'w-3/5', val: 'RESTful APIs', active: false },
              { w: 'w-11/12', val: 'INSTANT MATCH', active: false },
            ].map((row, idx) => (
              <div key={idx} className="flex items-center justify-between gap-2 text-[10px] font-mono">
                <div className="flex-1 h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.w} ${
                      row.active ? 'bg-[#F2541B]' : 'bg-white/25'
                    }`}
                  />
                </div>
                <span className="text-white/70 shrink-0">{row.val}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'kube':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-[#0D0D0D] border border-white/[0.06] p-3.5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
            <span>EV STATION MAP</span>
            <span className="text-emerald-400">2ND PRIZE</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 my-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`h-5 rounded border ${
                  i === 4 || i === 9
                    ? 'bg-[#F2541B]/25 border-[#F2541B]'
                    : 'bg-white/[0.04] border-white/[0.08]'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
            <span>GOOGLE MAPS API</span>
            <span className="text-white/80">HACK-STAR</span>
          </div>
        </div>
      );

    case 'cache':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-[#0D0D0D] border border-white/[0.06] p-3.5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
            <span>ALMA-LINK STACK</span>
            <span className="text-[#F2541B]">GOVT FINALIST</span>
          </div>
          <svg viewBox="0 0 220 76" className="w-full h-16" aria-hidden="true">
            <circle cx="110" cy="38" r="28" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <circle
              cx="110"
              cy="38"
              r="28"
              fill="none"
              stroke="#F2541B"
              strokeWidth="2.5"
              strokeDasharray="138 42"
              strokeLinecap="round"
            />
            <circle cx="110" cy="10" r="4" fill="#FFFFFF" />
            <circle cx="138" cy="38" r="4" fill="#F2541B" />
            <circle cx="82" cy="38" r="4" fill="#F2541B" />
          </svg>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
            <span>MONGODB + FIREBASE</span>
            <span className="text-white/80">RAZORPAY</span>
          </div>
        </div>
      );

    case 'studio':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-[#0D0D0D] border border-white/[0.06] p-3.5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
            <span>LANGCHAIN RAG</span>
            <span className="text-white/80">80%+ COV</span>
          </div>
          <svg viewBox="0 0 240 68" className="w-full h-14" aria-hidden="true">
            <path d="M40 34 H96 L124 18 H172 M96 34 L124 50 H172" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            <rect x="16" y="22" width="38" height="24" rx="6" fill="#171717" stroke="rgba(255,255,255,0.22)" />
            <rect x="82" y="22" width="34" height="24" rx="6" fill="#F2541B" />
            <rect x="168" y="8" width="46" height="20" rx="5" fill="#171717" stroke="#F2541B" />
            <rect x="168" y="40" width="46" height="20" rx="5" fill="#171717" stroke="rgba(255,255,255,0.2)" />
          </svg>
          <div className="text-[10px] font-mono text-[#9CA3AF]">AGENTIC CI/CD + SONARQUBE</div>
        </div>
      );

    case 'pipeline':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-[#0D0D0D] border border-white/[0.06] p-3.5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
            <span>UI &amp; REST MODULES</span>
            <span className="text-[#F2541B]">INTELLIPAAT</span>
          </div>
          <div className="flex items-end gap-1.5 h-16 px-1">
            {[38, 62, 52, 84, 74, 96, 68, 88, 56, 78].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-sm ${i >= 5 && i <= 7 ? 'bg-[#F2541B]' : 'bg-white/15'}`}
              />
            ))}
          </div>
          <div className="text-[10px] font-mono text-[#9CA3AF]">REACT · TYPESCRIPT · MONGODB</div>
        </div>
      );
  }
};
