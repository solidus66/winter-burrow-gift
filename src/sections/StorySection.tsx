import { useEffect, useRef } from 'react';
import { ArrowDown, Footprints } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ForestLayers from '../components/ForestLayers';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const scene = useRef<HTMLElement>(null);
  const distant = useRef<HTMLDivElement>(null);
  const foreground = useRef<HTMLDivElement>(null);
  const lantern = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(distant.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
        gsap.to(foreground.current, {
          yPercent: 19,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
        gsap.fromTo(lantern.current, { y: 22, opacity: 0.3 }, {
          y: -16,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top 75%', end: 'center center', scrub: 1 },
        });
        gsap.fromTo(copy.current, { y: 34, opacity: 0.35 }, {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top 70%', end: 'center center', scrub: 1 },
        });
      });
      return () => motion.revert();
    }, element);

    return () => context.revert();
  }, []);

  return (
    <section className="story-scroll" id="story" ref={scene} aria-labelledby="story-title">
      <div className="story-sticky">
        <div className="story-backdrop" aria-hidden="true" />
        <div className="parallax-layer" ref={distant}><ForestLayers layer="distant" className="story-forest story-forest--distant" /></div>
        <div className="story-ground" aria-hidden="true" />
        <div className="story-path" aria-hidden="true" />
        <div className="story-footprints" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i />
        </div>
        <div className="story-lantern-tree" aria-hidden="true"><span className="story-lantern-tree-snow" /></div>
        <div className="story-lantern-glow" aria-hidden="true" />
        <div className="story-lantern-hanging" aria-hidden="true">
          <span className="story-lantern-branch" />
          <span className="story-lantern-hook" />
          <div className="story-lantern" ref={lantern}>
            <span className="story-lantern-handle" />
            <span className="story-lantern-frame"><i /></span>
          </div>
        </div>
        <div className="parallax-layer" ref={foreground}><ForestLayers layer="foreground" className="story-forest story-forest--foreground" /></div>
        <div className="story-grain" aria-hidden="true" />

        <div className="story-glass" ref={copy}>
          <div className="story-mark"><Footprints size={17} strokeWidth={1.4} /> Глава первая <span /> Тёплый свет</div>
          <h2 id="story-title">Следуй за<br /><em>огоньком</em></h2>
          <p>Ты уже немного углубилась в лес. Вокруг только высокие ели, мягкий снег под ногами и тишина, которую изредка нарушает треск веток. Вдруг среди деревьев появляется тёплый огонёк. Неподалёку виднеются маленькие следы. Похоже, здесь кто-то проходил совсем недавно. Интересно, куда он направлялся и что там можно найти?</p>
          <a className="story-next" href="#activities">
            Давай пойдём за огоньком <ArrowDown size={15} />
          </a>
        </div>
        <div className="story-side-note">Иногда достаточно заметить один маленький огонёк, чтобы найти дорогу.</div>
        <div className="story-scroll-hint">Ещё немного дальше</div>
      </div>
    </section>
  );
}
