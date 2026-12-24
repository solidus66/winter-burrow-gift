import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Gift, Sparkles, X } from 'lucide-react';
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
  const closeButton = useRef<HTMLButtonElement>(null);
  const [isGiftOpen, setIsGiftOpen] = useState(false);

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

  useEffect(() => {
    if (!isGiftOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsGiftOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isGiftOpen]);

  const giftModal = isGiftOpen ? createPortal(
    <div className="gift-modal" role="presentation">
      <button className="gift-modal-backdrop" type="button" aria-label="Закрыть подарок" onClick={() => setIsGiftOpen(false)} />
      <section className="gift-modal-panel" role="dialog" aria-modal="true" aria-labelledby="gift-modal-title">
        <button className="gift-modal-close" ref={closeButton} type="button" onClick={() => setIsGiftOpen(false)} aria-label="Закрыть окно">
          <X size={20} />
        </button>

        <div className="gift-modal-scene" aria-hidden="true">
          <div className="gift-modal-aura" />
          <div className="gift-modal-rays" />
          <div className="gift-modal-sparks">
            <i /><i /><i /><i /><i /><i /><i /><i />
          </div>
          <div className="gift-modal-box">
            <div className="gift-modal-box-inside" />
            <div className="gift-modal-box-front">
              <span className="gift-modal-ribbon gift-modal-ribbon--vertical" />
              <span className="gift-modal-ribbon gift-modal-ribbon--horizontal" />
            </div>
            <div className="gift-modal-lid">
              <span className="gift-modal-lid-ribbon" />
              <span className="gift-modal-bow gift-modal-bow--left" />
              <span className="gift-modal-bow gift-modal-bow--right" />
            </div>
          </div>
          <span className="gift-modal-floor-light" />
        </div>

        <div className="gift-modal-content">
          <div className="gift-modal-kicker"><Sparkles size={14} /> Для тебя</div>
          <h2 id="gift-modal-title">Твоё маленькое<br /><em>зимнее приключение.</em></h2>
          <p>Внутри домика тебя ждёт история о маленькой мышке, большом зимнем лесу и самом уютном месте на свете.</p>
          <div className="gift-modal-game">
            <div className="gift-modal-game-mark"><Gift size={19} /></div>
            <div>
              <span>Твой подарок</span>
              <strong>Winter Burrow</strong>
              <small>И дополнение к нему</small>
            </div>
          </div>
          <a className="gift-modal-steam" href="https://store.steampowered.com/about/" target="_blank" rel="noreferrer">
            Установить Steam <ArrowUpRight size={16} />
          </a>
          <p className="gift-modal-note">Данные для входа спрятаны на открытке. А это ещё не последний сюрприз.</p>
        </div>
      </section>
    </div>,
    document.body
  ) : null;

  return (
    <>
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
            <button className="arrival-open" type="button" onClick={() => setIsGiftOpen(true)} aria-haspopup="dialog">
              Открыть подарок <Gift size={17} />
            </button>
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
      {giftModal}
    </>
  );
}
