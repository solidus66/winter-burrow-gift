import { useEffect, useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ForestLayers from '../components/ForestLayers';

gsap.registerPlugin(ScrollTrigger);

export default function HeroScene() {
  const scene = useRef<HTMLElement>(null);
  const distant = useRef<HTMLDivElement>(null);
  const middle = useRef<HTMLDivElement>(null);
  const foreground = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const cabin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(distant.current, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: 1 },
        });
        gsap.to(middle.current, {
          yPercent: 17,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: 1 },
        });
        gsap.to(foreground.current, {
          yPercent: 26,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: 1 },
        });
        gsap.to(cabin.current, {
          yPercent: 11,
          scale: 1.035,
          transformOrigin: '50% 100%',
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: 1 },
        });
        gsap.to(content.current, {
          y: -92,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top top', end: '58% top', scrub: 1 },
        });
      });
      return () => motion.revert();
    }, element);

    return () => context.revert();
  }, []);

  return (
    <section className="hero-scroll" ref={scene} aria-label="Начало зимнего путешествия">
      <div className="hero-sticky">
        <div className="sky-glow" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className="moon-halo" aria-hidden="true"><span /></div>
        <div className="parallax-layer hero-forest-distant" ref={distant}><ForestLayers layer="distant" /></div>
        <div className="snowy-ridge" aria-hidden="true" />
        <div className="cabin-scene" ref={cabin} aria-hidden="true">
          <div className="cabin-smoke"><i /><i /><i /></div>
          <div className="cabin-roof" />
          <div className="cabin-wall">
            <span className="cabin-window cabin-window--left" />
            <span className="cabin-door"><i /></span>
            <span className="cabin-window cabin-window--right" />
          </div>
          <div className="cabin-foundation" />
          <div className="cabin-light" />
        </div>
        <div className="parallax-layer hero-forest-middle" ref={middle}><ForestLayers layer="middle" /></div>
        <div className="snow-path" aria-hidden="true" />
        <div className="traveller" aria-hidden="true">
          <span className="traveller-tail" />
          <span className="traveller-body" />
          <span className="traveller-ear traveller-ear--one" />
          <span className="traveller-ear traveller-ear--two" />
          <span className="traveller-scarf" />
          <span className="traveller-lantern"><i /></span>
        </div>
        <div className="parallax-layer hero-forest-foreground" ref={foreground}><ForestLayers layer="foreground" /></div>
        <div className="snow-drift snow-drift--left" aria-hidden="true" />
        <div className="snow-drift snow-drift--right" aria-hidden="true" />
        <div className="snowfall snowfall--near" aria-hidden="true" />
        <div className="snowfall snowfall--far" aria-hidden="true" />

        <div className="hero-content" ref={content}>
          <div className="eyebrow"><Sparkles size={14} strokeWidth={1.5} /> Маленькое зимнее приключение</div>
          <h1>Некоторые истории<br /><em>начинаются с тихого</em><br />зимнего вечера</h1>
          <p className="hero-description">Говорят, стоит лишь свернуть с протоптанной тропинки, и привычный лес откроется совсем с другой стороны. За заснеженными елями может скрываться целый маленький мир, полный удивительных открытий.</p>
          <a className="frost-button" href="#story">
            Давай заглянем в эту историю <ArrowDown size={16} strokeWidth={1.6} />
          </a>
        </div>

        <div className="glass-note"><b /> В лесу сегодня тихо</div>
        <div className="scene-caption">Однажды в январе · в самой глубине елового леса</div>
      </div>
    </section>
  );
}
