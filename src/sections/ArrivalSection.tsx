import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, Gift, Sparkles, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ForestLayers from '../components/ForestLayers';
import CabinIllustration from '../components/CabinIllustration';

gsap.registerPlugin(ScrollTrigger);

export default function ArrivalSection() {
  const scene = useRef<HTMLElement>(null);
  const distant = useRef<HTMLDivElement>(null);
  const foreground = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);
  const [isGiftOpen, setIsGiftOpen] = useState(false);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(distant.current, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 } });
        gsap.to(foreground.current, { yPercent: 15, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
      return () => motion.revert();
    }, element);
    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!isGiftOpen) return;

    const dialogElement = dialog.current;
    if (!dialogElement) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const appRoot = document.getElementById('root');
    const previousInert = appRoot?.inert ?? false;
    const focusableSelector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(', ');

    const getFocusableElements = () =>
      Array.from(dialogElement.querySelectorAll<HTMLElement>(focusableSelector));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsGiftOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusableElements = getFocusableElements();
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        dialogElement.focus();
        return;
      }
      if (event.shiftKey && (document.activeElement === firstElement || !dialogElement.contains(document.activeElement))) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (document.activeElement === lastElement || !dialogElement.contains(document.activeElement))) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    if (appRoot) appRoot.inert = true;
    closeButton.current?.focus();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (appRoot) appRoot.inert = previousInert;
      previousFocus?.focus();
    };
  }, [isGiftOpen]);

  const continueJourney = () => {
    setIsGiftOpen(false);
    window.setTimeout(() => document.getElementById('steam-guide')?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  const giftModal = isGiftOpen ? createPortal(
    <div className="gift-modal" role="presentation">
      <button className="gift-modal-backdrop" type="button" aria-label="Закрыть подарок" onClick={() => setIsGiftOpen(false)} />
      <section className="gift-modal-panel" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="gift-modal-title" tabIndex={-1}>
        <button className="gift-modal-close" ref={closeButton} type="button" onClick={() => setIsGiftOpen(false)} aria-label="Закрыть окно"><X size={20} /></button>
        <div className="gift-modal-scene" aria-hidden="true">
          <div className="gift-modal-aura" />
          <div className="gift-modal-rays" />
          <div className="gift-modal-sparks"><i /><i /><i /><i /><i /><i /><i /><i /></div>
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
          <h2 id="gift-modal-title">Для тебя приготовили<br /><em>кое-что особенное.</em></h2>
          <p>В этой коробке спрятано приглашение в маленький зимний мир. Там тебя ждут заснеженные тропинки, тихие вечера у камина и множество историй, которые ещё только предстоит узнать.</p>
          <div className="gift-modal-game">
            <div className="gift-modal-game-mark"><Gift size={19} /></div>
            <div>
              <span>Твой подарок</span>
              <strong>Winter Burrow</strong>
              <small>Winter Burrow + дополнение.</small>
            </div>
          </div>
          <button className="gift-modal-continue" type="button" onClick={continueJourney}>Кажется, это ещё не всё <ArrowDown size={16} /></button>
        </div>
      </section>
    </div>,
    document.body
  ) : null;

  return (
    <>
      <section className="arrival-exterior" id="gift" ref={scene} aria-labelledby="arrival-title">
        <div className="arrival-exterior-backdrop" aria-hidden="true" />
        <div className="arrival-exterior-moon" aria-hidden="true" />
        <div className="arrival-exterior-ground" aria-hidden="true"><span className="arrival-ground-trail" /></div>
        <div className="parallax-layer arrival-exterior-distant" ref={distant}><ForestLayers layer="distant" /></div>
        <div className="arrival-exterior-cabin cabin-scene" aria-hidden="true"><CabinIllustration className="cabin-illustration" /></div>
        <div className="arrival-exterior-foreground" ref={foreground}><ForestLayers layer="foreground" /></div>
        <div className="snowfall snowfall--near" aria-hidden="true" />
        <div className="arrival-exterior-copy">
          <div className="arrival-kicker"><Sparkles size={14} /> Конец тропинки</div>
          <h2 id="arrival-title">Ты пришла<br /><em>к дому.</em></h2>
          <p>Вот и он. Небольшой домик, затерявшийся среди высоких елей. Из трубы поднимается тонкая струйка дыма, а в окнах мерцает тёплый свет. Похоже, внутри кто-то уже приготовился к уютному зимнему вечеру.</p>
          <a className="arrival-open" href="#gift-room">Войти в домик <ArrowDown size={16} /></a>
        </div>
        <div className="arrival-exterior-caption">Конец долгой лесной тропинки</div>
      </section>

      <section className="arrival-interior" id="gift-room" aria-labelledby="interior-title">
        <div className="interior-room-glow" aria-hidden="true" />
        <div className="interior-window interior-window--left" aria-hidden="true" />
        <div className="interior-window interior-window--right" aria-hidden="true" />
        <div className="interior-fireplace" aria-hidden="true">
          <div className="interior-fireplace-stone" />
          <div className="interior-fireplace-mantel" />
          <div className="interior-fireplace-hearth" />
          <div className="interior-fireplace-flame"><i /><b /><span /></div>
          <div className="interior-fireplace-logs"><i /><i /></div>
          <div className="interior-fireplace-embers"><i /><i /><i /></div>
        </div>
        <div className="interior-shelf" aria-hidden="true" />
        <div className="interior-rug" aria-hidden="true" />
        <div className="interior-christmas-tree" aria-hidden="true">
          <span className="interior-tree-star">✦</span>
          <span className="interior-tree-top" />
          <span className="interior-tree-middle" />
          <span className="interior-tree-bottom" />
          <span className="interior-tree-trunk" />
          <i className="interior-tree-light interior-tree-light--one" />
          <i className="interior-tree-light interior-tree-light--two" />
          <i className="interior-tree-light interior-tree-light--three" />
          <i className="interior-tree-light interior-tree-light--four" />
          <i className="interior-tree-bauble interior-tree-bauble--one" />
          <i className="interior-tree-bauble interior-tree-bauble--two" />
          <i className="interior-tree-bauble interior-tree-bauble--three" />
        </div>
        <div className="interior-present interior-gift-wrap" aria-hidden="true">
          <div className="gift-modal-box interior-gift-box">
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
          <span className="interior-present-card">Для тебя</span>
        </div>
        <div className="interior-copy">
          <div className="arrival-kicker"><Sparkles size={14} /> Тёплый приём</div>
          <h2 id="interior-title">Кажется, здесь<br /><em>тебя ждали.</em></h2>
          <p>Внутри оказалось совсем не так, как снаружи: тепло, тихо и по-домашнему уютно. Где-то потрескивают дрова, а мягкий свет ламп освещает небольшую комнату.</p>
          <p>У стены стоит нарядно украшенная коробка. На ней лежит маленькая открытка, а на ней написано твоё имя.</p>
          <p>Кажется, этот подарок всё это время ждал именно тебя.</p>
          <button className="arrival-open" type="button" onClick={() => setIsGiftOpen(true)} aria-haspopup="dialog">Открыть подарок <Gift size={17} /></button>
        </div>
      </section>
      {giftModal}
    </>
  );
}
