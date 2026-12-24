import { useEffect, useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroScene() {
  const scene = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(content.current, {
          y: -72,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top top', end: '58% top', scrub: 0.65 },
        });
      });
      return () => motion.revert();
    }, element);
    return () => context.revert();
  }, []);

  return (
    <section className="hero-scroll" ref={scene} aria-label="Начало зимнего путешествия">
      <div className="hero-sticky">
        <div className="hero-painted-scene" aria-hidden="true" />
        <div className="sky-glow" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className="snowfall snowfall--near" aria-hidden="true" />
        <div className="snowfall snowfall--far" aria-hidden="true" />

        <div className="hero-content" ref={content}>
          <div className="eyebrow"><Sparkles size={14} strokeWidth={1.5} /> Маленькое зимнее приключение</div>
          <h1>Некоторые истории<br /><em>начинаются с тихого</em><br />зимнего вечера</h1>
          <p className="hero-description">Говорят, стоит лишь свернуть с протоптанной тропинки, и привычный лес откроется совсем с другой стороны. За заснеженными елями может скрываться целый маленький мир, полный удивительных открытий.</p>
          <a className="frost-button" href="#story">Давай заглянем в эту историю <ArrowDown size={16} strokeWidth={1.6} /></a>
        </div>
        <div className="glass-note"><b /> В лесу сегодня тихо</div>
        <div className="scene-caption">Однажды в январе · в самой глубине елового леса</div>
      </div>
    </section>
  );
}
