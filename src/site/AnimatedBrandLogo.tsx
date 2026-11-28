import React, { useEffect, useRef, useState } from "react";
import type { LogoAnimationPreset } from "./cmsData";

interface AnimatedBrandLogoProps {
  enabled: boolean;
  preset: LogoAnimationPreset;
  tiltEnabled: boolean;
  colors: {
    c1: string;
    c2: string;
    c3: string;
    c4: string;
    c5: string;
    c6: string;
  };
  companyName: string;
}

/**
 * PURE SVG + CSS ANIMATED BRAND LOGO (ZERO WEBGL / ZERO THREE.JS)
 * - Uses the exact 4-rounded-square TameerOS logo mark
 * - Supports 5 Admin-selectable entrance presets:
 *   assemble | line-draw | mask-reveal | letter-stagger | sheen
 * - Plays once per session; final frame is always the exact original logo
 * - Optional subtle CSS-only 3D perspective tilt on desktop mouse move
 * - Completely static under prefers-reduced-motion or if JS fails
 */
export default function AnimatedBrandLogo({
  enabled,
  preset,
  tiltEnabled,
  colors,
  companyName,
}: AnimatedBrandLogoProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      setShouldAnimate(false);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShouldAnimate(false);
      return;
    }
    try {
      const key = `tameeros_logo_anim_${preset}`;
      if (!sessionStorage.getItem(key)) {
        setShouldAnimate(true);
        sessionStorage.setItem(key, "1");
      }
    } catch {
      setShouldAnimate(true);
    }
  }, [enabled, preset]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !wrapRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 7 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const animClass = shouldAnimate ? `logo-anim-${preset}` : "";

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative inline-flex flex-col items-center justify-center select-none"
      style={{
        perspective: "900px",
      }}
    >
      <div
        className={`relative p-6 sm:p-8 liquid-glass transition-transform duration-300 ${animClass}`}
        style={{
          borderRadius: "var(--radius-lg)",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
          boxShadow: "var(--elev-3)",
        }}
      >
        <svg
          width="156"
          height="156"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="tameeros-hero-logo-title"
          className="w-28 h-28 sm:w-36 sm:h-36 block"
        >
          <title id="tameeros-hero-logo-title">{companyName} logo</title>
          <defs>
            <linearGradient id="v5-o" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={colors.c1} />
              <stop offset="100%" stopColor={colors.c2} />
            </linearGradient>
            <linearGradient id="v5-r" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={colors.c3} />
              <stop offset="100%" stopColor={colors.c4} />
            </linearGradient>
            <linearGradient id="v5-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={colors.c5} />
              <stop offset="100%" stopColor={colors.c6} />
            </linearGradient>
          </defs>

          <rect className="logo-block logo-block-1" x="13" y="13" width="34" height="34" rx="10" fill="url(#v5-o)" stroke={colors.c1} strokeWidth="1.5" />
          <rect className="logo-block logo-block-2" x="53" y="13" width="34" height="34" rx="10" fill="url(#v5-o)" stroke={colors.c2} strokeWidth="1.5" />
          <rect className="logo-block logo-block-3" x="13" y="53" width="34" height="34" rx="10" fill="url(#v5-r)" stroke={colors.c3} strokeWidth="1.5" />
          <rect className="logo-block logo-block-4" x="53" y="53" width="34" height="34" rx="10" fill="url(#v5-b)" stroke={colors.c5} strokeWidth="1.5" />
        </svg>

        {/* Optional one-shot light sheen sweep */}
        {shouldAnimate && preset === "sheen" && (
          <div aria-hidden="true" className="logo-sheen-sweep pointer-events-none absolute inset-0 rounded-[inherit]" />
        )}

        <div className="mt-4 pt-3 text-center" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="font-bold text-sm tracking-tight" style={{ color: "var(--text-primary)" }}>
            {companyName}
          </div>
          <div className="text-[10px] tracking-[0.14em] uppercase mt-0.5" style={{ color: "var(--text-muted)" }}>
            Profit First Architecture
          </div>
        </div>
      </div>
    </div>
  );
}
