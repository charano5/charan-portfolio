import { useEffect, useState } from 'react';
import { NAV_ITEMS, type SectionId } from '../data/resume';

export function useActiveSection(): [SectionId, (id: SectionId) => void] {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const ratios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        // Check if scrolled very close to page bottom -> highlight contact
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80;
        if (nearBottom) {
          setActiveSection('contact');
          return;
        }

        let bestId: SectionId | null = null;
        let bestScore = 0;

        for (const id of sectionIds) {
          const score = ratios.get(id) ?? 0;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return [activeSection, setActiveSection];
}
