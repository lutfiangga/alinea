import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface RevealGroupConfig {
  targets: string;
  trigger?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function createArchitecturalReveals(
  scope: HTMLElement,
  groups: RevealGroupConfig[]
): gsap.Context | null {
  if (prefersReducedMotion()) return null;

  return gsap.context(() => {
    groups.forEach((group) => {
      const elements = scope.querySelectorAll(group.targets);
      if (elements.length === 0) return;

      const triggerEl = group.trigger
        ? scope.querySelector(group.trigger) ?? scope
        : scope;

      gsap.from(elements, {
        y: group.y ?? 22,
        opacity: 0,
        duration: group.duration ?? 0.65,
        stagger: group.stagger ?? 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: triggerEl,
          start: group.start ?? 'top 84%',
          once: true,
        },
      });
    });
  }, scope);
}
