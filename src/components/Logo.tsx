import React from "react";

/**
 * Text-based neon wordmark used until Pranav supplies the real logo file
 * (the neon palm/skyline mark from Instagram). Drop the image in /public and
 * swap this out — the layout already reserves the right space.
 */
const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`inline-flex flex-col leading-none font-display ${className}`}>
    <span className="text-[0.95em] font-extrabold tracking-tight neon-pink">
      MIDNIGHT
    </span>
    <span className="text-[0.62em] font-semibold tracking-[0.42em] neon-cyan -mt-[0.1em]">
      VENDING
    </span>
  </span>
);

export default Logo;
