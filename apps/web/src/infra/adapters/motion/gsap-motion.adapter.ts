import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionPort } from '../../../domain/ports/motion/motion.port';

export class GsapMotionAdapter implements MotionPort {
  mount(root: HTMLElement) {
    gsap.registerPlugin(Flip, ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        root.querySelectorAll<HTMLElement>('[data-gallery]').forEach(gallery => {
          const items = gallery.querySelectorAll('[data-cell]');
          const caption = gallery.querySelector('[data-caption]');
          gallery.dataset.expanded = 'true';
          const state = Flip.getState([...items, ...(caption ? [caption] : [])], { props: 'filter,opacity' });
          gallery.dataset.expanded = 'false';
          const row = gallery.dataset.gallery === 'row';
          const timeline = Flip.to(state, {
            ease: 'none', absoluteOnLeave: row, scale: !row, simple: true,
            scrollTrigger: { trigger: gallery, start: 'center center', end: '+=300%', pin: gallery.parentElement, scrub: true },
          });
          const children = gallery.querySelectorAll('[data-cell] > div');
          timeline.fromTo(children, { scale: 2 }, { scale: 1, ease: 'none', duration: timeline.duration() || 1 }, 0);
        });
      }, root);
      const refresh = () => ScrollTrigger.refresh();
      document.fonts.ready.then(refresh);
      return () => { context.revert(); gsap.set(root.querySelectorAll('[data-gallery], [data-cell], [data-cell] > div, [data-caption]'), {clearProps:'all'}); }; 
    });
    return () => media.revert();
  }
}
