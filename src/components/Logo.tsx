import React from "react";

interface LogoProps {
  className?: string;
  size?: number | string;
  color1?: string;
  color2?: string;
  color3?: string;
  color4?: string;
  color5?: string;
  color6?: string;
}

export default function Logo({
  className = "",
  size = 36,
  color1 = "#f4b251",
  color2 = "#cb8118",
  color3 = "#e26c54",
  color4 = "#b13720",
  color5 = "#6783a4",
  color6 = "#435973"
}: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Soft ocre/orange gradient for top squares */}
        <linearGradient id="orangeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>

        {/* Rich brick-red/terracotta gradient for bottom-left square */}
        <linearGradient id="redGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color3} />
          <stop offset="100%" stopColor={color4} />
        </linearGradient>

        {/* Elegant steel-blue gradient for bottom-right square */}
        <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="100%" stopColor={color6} />
          <stop offset="0%" stopColor={color5} />
        </linearGradient>

        {/* Filter to achieve the warm, elegant depth of the icon */}
        <filter id="softShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.25" />
          <feDropShadow dx="0" dy="0.5" stdDeviation="0.8" floodColor="#000000" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Top Left: Orange/Yellow Square */}
      <rect
        x="13"
        y="13"
        width="34"
        height="34"
        rx="10"
        fill="url(#orangeGrad)"
        filter="url(#softShadow)"
      />

      {/* Top Right: Orange/Yellow Square */}
      <rect
        x="53"
        y="13"
        width="34"
        height="34"
        rx="10"
        fill="url(#orangeGrad)"
        filter="url(#softShadow)"
      />

      {/* Bottom Left: Terracotta Brick-Red Square */}
      <rect
        x="13"
        y="53"
        width="34"
        height="34"
        rx="10"
        fill="url(#redGrad)"
        filter="url(#softShadow)"
      />

      {/* Bottom Right: Steel-Blue Square */}
      <rect
        x="53"
        y="53"
        width="34"
        height="34"
        rx="10"
        fill="url(#blueGrad)"
        filter="url(#softShadow)"
      />
    </svg>
  );
}
