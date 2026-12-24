import { useCallback, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import CabinIllustration from '../components/CabinIllustration';
import gsap from 'gsap';
import { useSceneMotion } from '../hooks/useSceneMotion';

export default function EpilogueSection() {
  const scene = useRef<HTMLElement>(null);
  const note = useRef<HTMLDivElement>(null);

  const animateScene = useCallback((element: HTMLElement) => {
    gsap.fromTo(note.current, { opacity: 0.25 }, {
      opacity: 1,
      ease: 'none',
      scrollTrigger: { trigger: element, start: 'top 75%', end: 'center center', scrub: 1 },
    });
  }, []);

  useSceneMotion(scene, animateScene);

  return (
    <section className="epilogue-section" id="epilogue" ref={scene} aria-labelledby="epilogue-title">
      <div className="epilogue-sky" aria-hidden="true" />
      <div className="epilogue-snow epilogue-snow--back" aria-hidden="true" />
      <div className="epilogue-workshop" aria-hidden="true"><CabinIllustration className="cabin-illustration epilogue-cabin-art" /></div>
      <div className="epilogue-snow epilogue-snow--front" aria-hidden="true" />
      <div className="epilogue-note" ref={note}>
        <div className="epilogue-kicker"><Sparkles size={15} /> Послание из мастерской</div>
        <h2 id="epilogue-title">Где-то за холмами<br /><em>ещё горит свет</em></h2>
        <div className="epilogue-letter">
          <p>Кажется, на этом наша история могла бы закончиться…</p>
          <p>Но в зимнем лесу не всё так просто.</p>
          <p>Где-то за заснеженными холмами есть мастерская, в которой один очень старательный мастер немного переоценил свои силы. Один подарок всё ещё мастерится, календарь почему-то продолжает перелистывать страницы, а мастерская никак не может отправиться на заслуженный отдых.</p>
          <p>Но мастер обещает, что ожидание того стоит.</p>
          <strong>Некоторые подарки просто требуют чуть больше времени.</strong>
        </div>
        <div className="epilogue-signature">Продолжение следует…</div>
      </div>
    </section>
  );
}
