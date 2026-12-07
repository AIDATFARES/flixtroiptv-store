'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Flixtro mark: white "F" with an orange play triangle on a solid blue tile.
 * Same drawing as public/brand/flixtro-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="fx-logo__mark">
      <rect width="64" height="64" rx="14" fill="#1d4ed8" />
      <path d="M17 14h28v8H26v6h15v8H26v14h-9z" fill="#ffffff" />
      <path d="M36 38l16 9-16 9z" fill="#f97316" />
    </svg>
  );
}

/** Flixtro logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="fx-logo" aria-label="Flixtro IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="fx-logo__text">
        <span className="fx-logo__name">Flixtro</span>
      </span>
    </Link>
  );
}
