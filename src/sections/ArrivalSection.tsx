import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Gift, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ForestLayers from '../components/ForestLayers';

gsap.registerPlugin(ScrollTrigger);

export default function ArrivalSection() {
  const scene = useRef<HTMLElement>(null);
  const distant = useRef<HTMLDivElement>(null);
  const foreground = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(distant.current, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 } });
        gsap.to(foreground.current, { yPercent: 15, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 } });
        gsap.fromTo(light.current, { opacity: 0.35, scale: 0.82 }, { opacity: 1, scale: 1.08, ease: 'none', scrollTrigger: { trigger: element, start: 'top 80%', end: 'center center', scrub: 1 } });
        gsap.fromTo(copy.current, { y: 38, opacity: 0.25 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: element, start: 'top 75%', end: 'center center', scrub: 1 } });
      });
      return () => motion.revert();
    }, element);
    return () => context.revert();
  }, []);

  return (
    <section className="arrival-scroll" id="gift" ref={scene} aria-labelledby="arrival-title">
      <div className="arrival-sticky">
        <div className="arrival-backdrop" aria-hidden="true" />
        <div className="arrival-moon" aria-hidden="true" />
        <div className="parallax-layer arrival-forest-distant" ref={distant}><ForestLayers layer="distant" /></div>
        <div className="arrival-cabin cabin-scene" aria-hidden="true">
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
        <div className="arrival-lantern-glow" ref={light} aria-hidden="true" />
        <div className="arrival-snow-path" aria-hidden="true" />
        <div className="parallax-layer arrival-forest-foreground" ref={foreground}><ForestLayers layer="foreground" /></div>
        <div className="snowfall snowfall--near" aria-hidden="true" />

        <div className="arrival-copy" ref={copy}>
          <div className="arrival-kicker"><Sparkles size={14} /> Конец тропинки</div>
          <h2 id="arrival-title">Ты дошла<br /><em>до дома.</em></h2>
          <p>В окне горит свет, внутри тепло, а у порога уже кое-что ждёт именно тебя.</p>
          <button className="arrival-open" type="button" onClick={() => setIsRevealed((value) => !value)} aria-expanded={isRevealed} aria-controls="arrival-reveal">
            {isRevealed ? 'Спрятать подарок' : 'Открыть подарок'}
            {isRevealed ? <ArrowUpRight size={17} /> : <Gift size={17} />}
          </button>
          <div className={`arrival-reveal${isRevealed ? ' is-open' : ''}`} id="arrival-reveal" aria-hidden={!isRevealed}>
            <span className="arrival-reveal-label">Внутри тебя ждёт</span>
            <strong>Winter Burrow</strong>
            <span className="arrival-reveal-detail">И дополнение к нему. Самое время устроить себе маленькое зимнее приключение.</span>
            <a href="https://store.steampowered.com/about/" target="_blank" rel="noreferrer">Установить Steam <ArrowUpRight size={14} /></a>
            <span className="arrival-account-note">Данные для входа спрятаны на открытке.</span>
          </div>
        </div>

        <div className="arrival-gift-art" aria-hidden="true">
          <div className="arrival-gift-halo" />
          <div className="arrival-gift-box">
            <span className="arrival-gift-lid" />
            <span className="arrival-gift-ribbon arrival-gift-ribbon--vertical" />
            <span className="arrival-gift-ribbon arrival-gift-ribbon--horizontal" />
            <span className="arrival-gift-bow arrival-gift-bow--left" />
            <span className="arrival-gift-bow arrival-gift-bow--right" />
          </div>
          <span className="arrival-gift-snow arrival-gift-snow--one" />
          <span className="arrival-gift-snow arrival-gift-snow--two" />
        </div>
        <div className="arrival-footnote">Но это ещё не конец истории. Один маленький сюрприз пока в пути.</div>
        <div className="arrival-caption">Там, где всегда ждут</div>
      </div>
    </section>
  );
}
