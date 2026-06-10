import React from "react";

/**
 * Neon line-art vending machine, drawn to echo the Instagram creative
 * (glowing magenta/cyan outline on black, lit product slots, card reader).
 * Pure SVG so it scales crisply and needs no image asset.
 */
const VendingMachine = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 300 440"
    className={className}
    role="img"
    aria-label="Smart vending machine"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <filter id="mv-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id="mv-screen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1a1430" />
        <stop offset="100%" stopColor="#0a0718" />
      </linearGradient>
    </defs>

    {/* Cabinet body */}
    <g filter="url(#mv-glow)">
      <rect
        x="40" y="20" width="220" height="380" rx="22"
        fill="#0b0818" stroke="#ff2da8" strokeWidth="2.5"
      />
      {/* Glass display frame */}
      <rect
        x="58" y="40" width="150" height="300" rx="12"
        fill="url(#mv-screen)" stroke="#19e3ff" strokeWidth="2"
      />
    </g>

    {/* Product grid */}
    {(() => {
      const colors = ["#ff2da8", "#19e3ff", "#2bff88", "#ffae2b", "#b06bff", "#ff4dd2"];
      const cells = [];
      let i = 0;
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 2; col++) {
          const x = 70 + col * 70;
          const y = 54 + row * 95;
          const c = colors[i % colors.length];
          cells.push(
            <g key={i} filter="url(#mv-glow)">
              <rect x={x} y={y} width="56" height="78" rx="8" fill="none" stroke={c} strokeWidth="1.6" />
              {/* little product silhouette */}
              <rect x={x + 22} y={y + 16} width="12" height="40" rx="5" fill="none" stroke={c} strokeWidth="1.6" />
              {/* coil shelf */}
              <line x1={x + 8} y1={y + 66} x2={x + 48} y2={y + 66} stroke={c} strokeWidth="1.2" opacity="0.7" />
            </g>
          );
          i++;
        }
      }
      return cells;
    })()}

    {/* Right control column: card reader + dispenser */}
    <g filter="url(#mv-glow)">
      <rect x="216" y="46" width="34" height="150" rx="8" fill="none" stroke="#19e3ff" strokeWidth="1.6" />
      {/* keypad dots */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <circle key={`${r}-${c}`} cx={224 + c * 9} cy={70 + r * 11} r="2.4" fill="#19e3ff" />
        ))
      )}
      {/* card reader slot */}
      <rect x="222" y="120" width="22" height="30" rx="4" fill="none" stroke="#ff2da8" strokeWidth="1.6" />
      <line x1="226" y1="135" x2="240" y2="135" stroke="#ff2da8" strokeWidth="2" />
      {/* TAP indicator */}
      <circle cx="233" cy="172" r="9" fill="none" stroke="#2bff88" strokeWidth="1.6" />
      <circle cx="233" cy="172" r="3.5" fill="#2bff88" />
    </g>

    {/* Dispenser tray */}
    <g filter="url(#mv-glow)">
      <rect x="58" y="352" width="184" height="36" rx="8" fill="none" stroke="#ff2da8" strokeWidth="1.8" />
      <text x="150" y="376" textAnchor="middle" fontFamily="monospace" fontSize="13" letterSpacing="3" fill="#6ef0ff">
        TAP TO START
      </text>
    </g>

    {/* feet */}
    <rect x="62" y="400" width="24" height="14" rx="3" fill="#ff2da8" opacity="0.8" filter="url(#mv-glow)" />
    <rect x="214" y="400" width="24" height="14" rx="3" fill="#19e3ff" opacity="0.8" filter="url(#mv-glow)" />
  </svg>
);

export default VendingMachine;
