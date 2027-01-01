import { useEffect, useMemo, useRef, useState } from 'react';
import type Lenis from 'lenis';
import { isAutoRecordMode, useAutoRecord, type AutoWaypoint } from '../hooks/useAutoRecord';

declare global {
  interface Window {
    __LENIS__?: Lenis | null;
    __AUTO_RECORD__?: boolean;
  }
}

function getSectionStops(): number[] {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('section, footer'));
  const seen = new Set<number>();
  const stops: number[] = [];
  for (const node of nodes) {
    const top = Math.max(0, Math.round(node.getBoundingClientRect().top + window.scrollY));
    if (top > 40 && !seen.has(top)) {
      seen.add(top);
      stops.push(top);
    }
  }
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  if (maxScroll > 40 && !stops.some((y) => Math.abs(y - maxScroll) < 40)) {
    stops.push(maxScroll);
  }
  return stops.sort((a, b) => a - b);
}

export function AutoRecorder() {
  const enabled = useMemo(() => isAutoRecordMode(), []);
  const [mounted, setMounted] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const sync = () => {
      lenisRef.current = window.__LENIS__ ?? null;
      raf = requestAnimationFrame(sync);
    };
    sync();
    const timer = window.setTimeout(() => setMounted(true), 50);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [enabled]);

  const waypoints = useMemo<AutoWaypoint[]>(() => {
    if (!enabled || !mounted) return [];
    const stops = getSectionStops();
    return stops.map((_, i) => ({
      target: () => {
        const current = getSectionStops();
        return current[Math.min(i, current.length - 1)] ?? 0;
      },
      duration: 1.8,
      pauseMs: 1000,
    }));
  }, [enabled, mounted]);

  useAutoRecord({
    enabled: enabled && mounted,
    lenisRef,
    waypoints,
  });

  return null;
}
