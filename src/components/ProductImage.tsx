import { useState } from 'react';
import { Package } from 'lucide-react';
import type { CustomVisualVariant } from '../types/store';

interface ProductImageProps {
  src?: string;
  visualVariant?: CustomVisualVariant;
  alt: string;
  className?: string;
  priority?: boolean;
}

function PogladoskopVisual({ className }: { className: string }) {
  return (
    <div
      role="img"
      aria-label="Poglądoskop — biometryczny kątomierz zarostu"
      className={`relative flex items-center justify-center bg-gradient-to-br from-[#ECEFF3] via-[#E3E7EE] to-[#D6DCE6] overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pgMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FA" />
            <stop offset="50%" stopColor="#CFD6DF" />
            <stop offset="100%" stopColor="#9FA9B8" />
          </linearGradient>
          <linearGradient id="pgSurface" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E1E5EB" />
            <stop offset="100%" stopColor="#CFD5DF" />
          </linearGradient>
          <radialGradient id="pgLens" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#2A3444" />
            <stop offset="65%" stopColor="#121721" />
            <stop offset="100%" stopColor="#090C11" />
          </radialGradient>
        </defs>

        {/* Studio concrete table plane */}
        <rect x="0" y="212" width="400" height="88" fill="url(#pgSurface)" />
        <line x1="0" y1="212" x2="400" y2="212" stroke="#BCC4D0" strokeWidth="1" />

        {/* Soft ground shadow */}
        <ellipse cx="200" cy="232" rx="112" ry="16" fill="#0F172A" opacity="0.14" />

        {/* Brushed aluminum protractor base */}
        <rect
          x="104"
          y="78"
          width="192"
          height="146"
          rx="14"
          fill="url(#pgMetal)"
          stroke="#99A3B2"
          strokeWidth="1.5"
        />

        {/* Subtle inner chamfer */}
        <rect
          x="112"
          y="86"
          width="176"
          height="130"
          rx="9"
          fill="#F8FAFC"
          stroke="#CBD2DC"
          strokeWidth="1"
        />

        {/* Biometric beard protractor arc */}
        <path
          d="M 142 184 A 58 58 0 0 1 258 184"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="10"
          strokeLinecap="butt"
        />
        <path
          d="M 142 184 A 58 58 0 0 1 200 126"
          fill="none"
          stroke="#003399"
          strokeWidth="10"
        />
        <path
          d="M 200 126 A 58 58 0 0 1 258 184"
          fill="none"
          stroke="#B91C1C"
          strokeWidth="10"
        />

        {/* Center optical scanner lens */}
        <circle cx="200" cy="184" r="24" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="200" cy="184" r="18" fill="url(#pgLens)" />
        <circle cx="194" cy="178" r="4" fill="#93C5FD" opacity="0.45" />

        {/* 50/50 needle pointing straight up */}
        <line
          x1="200"
          y1="184"
          x2="200"
          y2="112"
          stroke="#111315"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="200" cy="184" r="5" fill="#111315" />

        {/* Fine calibration ticks */}
        <g stroke="#64748B" strokeWidth="1.2">
          <line x1="134" y1="184" x2="142" y2="184" />
          <line x1="258" y1="184" x2="266" y2="184" />
          <line x1="200" y1="115" x2="200" y2="123" />
          <line x1="154" y1="138" x2="160" y2="144" />
          <line x1="246" y1="138" x2="240" y2="144" />
        </g>

        {/* Minimal geometric 50/50 coin graphic beside device */}
        <circle
          cx="326"
          cy="214"
          r="18"
          fill="#E2E8F0"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        <path d="M 326 196 A 18 18 0 0 1 326 232 Z" fill="#CBD5E1" />
        <text
          x="130"
          y="104"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fill="#525B68"
        >
          50% / 50%
        </text>
        <text
          x="248"
          y="104"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fill="#003399"
        >
          LIT. G
        </text>
      </svg>
    </div>
  );
}

function Tramwaj17Visual({ className }: { className: string }) {
  return (
    <div
      role="img"
      aria-label="Tramwaj 17 Live — skaner biometryczny nad kasownikiem"
      className={`relative flex items-center justify-center bg-gradient-to-br from-[#ECEFF3] via-[#E2E6EE] to-[#D4DBE5] overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="trBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262B33" />
            <stop offset="100%" stopColor="#12151A" />
          </linearGradient>
          <linearGradient id="trPole" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#CBD2DC" />
            <stop offset="50%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <radialGradient id="trLens" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="55%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>

        {/* Subtle concrete studio shelf */}
        <rect x="0" y="220" width="400" height="80" fill="#D8DEE8" />
        <line x1="0" y1="220" x2="400" y2="220" stroke="#BCC5D3" strokeWidth="1" />

        {/* Vertical tram handrail pole */}
        <rect x="191" y="24" width="18" height="236" fill="url(#trPole)" />
        <ellipse cx="200" cy="260" rx="48" ry="10" fill="#0F172A" opacity="0.14" />

        {/* Mounted biometric ticket-validator housing */}
        <rect
          x="128"
          y="74"
          width="144"
          height="132"
          rx="12"
          fill="url(#trBody)"
          stroke="#3B424D"
          strokeWidth="1.5"
        />

        {/* Top route 17 strip */}
        <rect x="142" y="88" width="116" height="24" rx="4" fill="#1F242C" />
        <circle cx="154" cy="100" r="3.5" fill="#DC2626" />
        <text
          x="166"
          y="104"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
          fontWeight="600"
          fill="#F8FAFC"
        >
          LINIA 17 · LIVE
        </text>

        {/* Central real-time optical biometric dome */}
        <circle cx="200" cy="148" r="24" fill="#2E3540" stroke="#525B68" strokeWidth="1.5" />
        <circle cx="200" cy="148" r="17" fill="url(#trLens)" />
        <circle cx="195" cy="142" r="4" fill="#93C5FD" opacity="0.55" />

        {/* Target reticle brackets around lens */}
        <g stroke="#3B82F6" strokeWidth="1.5" fill="none" opacity="0.9">
          <path d="M 164 134 L 164 124 L 174 124" />
          <path d="M 226 124 L 236 124 L 236 134" />
          <path d="M 164 162 L 164 172 L 174 172" />
          <path d="M 226 172 L 236 172 L 236 162" />
        </g>

        {/* Bottom ticket slot */}
        <rect x="158" y="186" width="84" height="7" rx="3.5" fill="#0A0C0F" stroke="#475569" strokeWidth="1" />
        <text
          x="290"
          y="104"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fill="#003399"
        >
          LIT. H
        </text>
      </svg>
    </div>
  );
}

export function ProductImage({
  src,
  visualVariant,
  alt,
  className = '',
  priority = false,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (visualVariant === 'pogladoskop') {
    return <PogladoskopVisual className={className} />;
  }

  if (visualVariant === 'tramwaj17') {
    return <Tramwaj17Visual className={className} />;
  }

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#ECEFF3] to-[#DFE4EA] text-[#5C6470] p-6 text-center ${className}`}
      >
        <Package className="w-8 h-8 stroke-[1.5]" aria-hidden="true" />
        <span className="text-xs font-medium max-w-[20ch] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
