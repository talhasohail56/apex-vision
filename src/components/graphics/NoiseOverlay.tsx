"use client";

/**
 * NoiseOverlay — film grain texture using inline SVG data URI.
 * Applied as a fixed overlay with very low opacity (3%).
 * The noise-bg class is defined in globals.css.
 */
export default function NoiseOverlay() {
  return <div className="noise-bg" aria-hidden="true" />;
}
