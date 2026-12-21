'use client';

import { useEffect, useRef } from 'react';

/** A root system drawn down the left edge of the page, revealed by scroll. */
export function Roots() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = reduce || max <= 0 ? 1 : Math.min(1, (window.scrollY + window.innerHeight * 0.6) / (max + window.innerHeight * 0.6));
      paths.forEach((el, i) => {
        const start = i === 0 ? 0 : 0.12 + i * 0.1;
        const local = Math.max(0, Math.min(1, (p - start) / (1 - start)));
        el.style.strokeDashoffset = String(1 - local);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const common = { vectorEffect: 'non-scaling-stroke' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1, fill: 'none', strokeLinecap: 'round' as const };
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-10 hidden h-full w-[96px] md:block lg:w-[140px]"
      viewBox="0 0 160 1000"
      preserveAspectRatio="none"
    >
      <path {...common} d="M80 0 C 78 120, 96 200, 70 330 S 60 520, 84 640 S 70 860, 82 1000" stroke="#B97C4F" strokeWidth="3" />
      <path {...common} d="M72 260 C 40 300, 30 340, 22 410" stroke="#6F4224" strokeWidth="2" />
      <path {...common} d="M64 420 C 100 450, 120 480, 128 560" stroke="#6F4224" strokeWidth="2" />
      <path {...common} d="M76 600 C 44 640, 36 690, 30 760" stroke="#6F4224" strokeWidth="2" />
      <path {...common} d="M80 760 C 108 790, 124 830, 126 900" stroke="#6F4224" strokeWidth="2" />
    </svg>
  );
}
