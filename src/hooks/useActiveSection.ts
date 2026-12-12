import { useEffect, useState } from 'react';

export const NAV_SECTION_IDS = [
  'home',
  'about',
  'education',
  'career',
  'works',
  'theatre',
  'media',
  'awards',
  'contact',
] as const;

export type NavSectionId = (typeof NAV_SECTION_IDS)[number];

export function useActiveSection(): NavSectionId {
  const [active, setActive] = useState<NavSectionId>('home');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const ratios = new Map<string, number>();

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });

      let bestId: NavSectionId = 'home';
      let bestRatio = -1;
      for (const id of NAV_SECTION_IDS) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }
      if (bestRatio > 0) {
        setActive(bestId);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-20% 0px -45% 0px',
      threshold: [0, 0.15, 0.35, 0.6],
    });

    NAV_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });
    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return active;
}
