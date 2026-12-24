import { ArrowDown, Footprints } from 'lucide-react';

export default function StorySection() {
  return (
    <section className="story-intro" id="story" aria-labelledby="story-title">
      <div className="story-backdrop" aria-hidden="true" />
      <div className="story-grain" aria-hidden="true" />
      <div className="story-glass">
        <div className="story-mark"><Footprints size={17} strokeWidth={1.4} /> Глава первая <span /> Тихий вечер</div>
        <h2 id="story-title">Следуй за<br /><em>огоньком</em></h2>
        <p>Между заснеженными елями виднеется тёплый свет. Кажется, он указывает дорогу. Кто-то уже оставил для тебя следы.</p>
        <a className="story-next" href="#story">
          Продолжить путь <ArrowDown size={15} />
        </a>
      </div>
      <div className="story-side-note">Иногда самые важные истории<br />начинаются с маленького шага.</div>
    </section>
  );
}
