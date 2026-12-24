import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EpilogueSection() {
  const scene = useRef<HTMLElement>(null);
  const note = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(note.current, { y: 42, opacity: 0.25 }, {
          y: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: element, start: 'top 75%', end: 'center center', scrub: 1 },
        });
      });
      return () => motion.revert();
    }, element);
    return () => context.revert();
  }, []);

  return (
    <section className="epilogue-section" id="epilogue" ref={scene} aria-labelledby="epilogue-title">
      <div className="epilogue-sky" aria-hidden="true" />
      <div className="epilogue-snow epilogue-snow--back" aria-hidden="true" />
      <div className="epilogue-workshop" aria-hidden="true">
        <div className="epilogue-smoke"><i /><i /><i /></div>
        <div className="epilogue-roof" />
        <div className="epilogue-house">
          <span /><span /><span />
        </div>
        <div className="epilogue-window epilogue-window--left" />
        <div className="epilogue-window epilogue-window--right" />
        <div className="epilogue-door" />
        <div className="epilogue-workshop-glow" />
      </div>
      <div className="epilogue-snow epilogue-snow--front" aria-hidden="true" />
      <div className="epilogue-note" ref={note}>
        <div className="epilogue-kicker"><Sparkles size={15} /> Послание из мастерской</div>
        <h2 id="epilogue-title">Это ещё<br /><em>не конец.</em></h2>
        <div className="epilogue-letter">
          <p>Кажется, на этом наша история могла бы закончиться…</p>
          <p>Но в зимнем лесу не всё так просто.</p>
          <p>Где-то за заснеженными холмами есть мастерская, в которой один очень старательный мастер немного переоценил свои силы. Один подарок всё ещё мастерится, календарь почему-то продолжает перелистывать страницы, а мастерская никак не может отправиться на заслуженный отдых.</p>
          <p>Но мастер обещает, что ожидание того стоит.</p>
          <strong>Некоторые подарки просто требуют чуть больше времени.</strong>
        </div>
        <div className="epilogue-signature">Продолжение следует…</div>
      </div>
      <div className="epilogue-caption">Где-то за холмами ещё горит свет</div>
    </section>
  );
}
