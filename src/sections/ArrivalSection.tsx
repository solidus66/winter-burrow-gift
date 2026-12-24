import { Gift, Sparkles } from 'lucide-react';

export default function ArrivalSection() {
  return (
    <section className="arrival-section" id="gift" aria-labelledby="arrival-title">
      <div className="arrival-glow" aria-hidden="true" />
      <div className="arrival-card">
        <div className="arrival-icon"><Gift size={22} strokeWidth={1.4} /></div>
        <div className="arrival-kicker"><Sparkles size={13} /> Конец тропинки</div>
        <h2 id="arrival-title">У меня есть<br /><em>кое-что для тебя</em></h2>
        <p>Но прежде чем открыть подарок, давай устроимся поудобнее. Впереди ещё одна маленькая история.</p>
        <span className="arrival-stamp">С теплом, из зимнего леса</span>
      </div>
    </section>
  );
}
