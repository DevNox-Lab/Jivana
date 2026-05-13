import { useState } from 'react';

/**
 * SceneImage
 * --------------------------------
 * Photo layered on top of a CSS gradient scene (e.g. `scene-sea`).
 *
 * - The gradient is always painted first → it acts as the loading state
 *   and as a graceful fallback if the image 404s or is blocked.
 * - On image error or when no `src` is provided, only the gradient shows.
 * - The optional `overlay` darkens the photo so text on top stays legible.
 *
 * Props:
 *   src        — image URL (optional; if omitted, only gradient renders)
 *   alt        — accessibility text
 *   scene      — gradient class name from index.css (e.g. "scene-sunset")
 *   overlay    — "none" | "soft" | "strong" | "bottom"  (default: "soft")
 *   eager      — when true, sets fetchpriority + eager loading (use for hero)
 *   fill       — when true, becomes `absolute inset-0` instead of `relative`
 *   className  — extra classes on the wrapper
 *   children   — content rendered above the photo (badges, titles, etc.)
 */
export default function SceneImage({
  src,
  alt = '',
  scene = 'scene-sea',
  overlay = 'soft',
  eager = false,
  fill = false,
  className = '',
  rounded = '',
  children,
}) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  const overlayClass = {
    none: '',
    soft: 'bg-gradient-to-t from-charcoal-900/55 via-charcoal-900/15 to-charcoal-900/10',
    strong: 'bg-charcoal-900/45',
    bottom: 'bg-gradient-to-t from-charcoal-900/70 via-charcoal-900/20 to-transparent',
  }[overlay] || '';

  const positionClass = fill ? 'absolute inset-0' : 'relative';

  return (
    <div className={`${positionClass} overflow-hidden ${scene} ${rounded} ${className}`}>
      {showImage && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchpriority={eager ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {showImage && overlayClass && (
        <div className={`absolute inset-0 ${overlayClass}`} aria-hidden="true" />
      )}
      {/* Subtle grain over everything for cohesion */}
      <div className="absolute inset-0 grain pointer-events-none" aria-hidden="true" />
      {children && <div className="relative h-full w-full">{children}</div>}
    </div>
  );
}
