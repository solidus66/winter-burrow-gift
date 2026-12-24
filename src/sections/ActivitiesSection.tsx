import { useState } from 'react';
import { Check, Footprints, Snowflake, Sparkles } from 'lucide-react';

const lights = [0, 1, 2, 3, 4];
const tracks = [2, 0, 1];

export default function ActivitiesSection() {
  const [foundLights, setFoundLights] = useState<number[]>([]);
  const [foundTracks, setFoundTracks] = useState<number[]>([]);
  const [wish, setWish] = useState('');
  const [wishSaved, setWishSaved] = useState(false);

  const toggleLight = (light: number) => {
    setFoundLights((current) => current.includes(light) ? current : [...current, light]);
  };
  const tapTrack = (track: number) => {
    setFoundTracks((current) => current.includes(track) ? current : [...current, track]);
  };

  return (
    <section className="activities-section" id="activities" aria-labelledby="activities-title">
      <div className="activities-inner">
        <div className="activities-heading">
          <div className="activities-kicker"><Sparkles size={15} /> Небольшая остановка</div>
          <h2 id="activities-title">Лес приготовил<br /><em>пару секретов</em></h2>
          <p>Перед тем как заглянуть в домик, можно немного осмотреться. Здесь нет спешки и обязательных заданий.</p>
        </div>

        <div className="activities-grid">
          <article className="activity-card activity-card--lights">
            <div className="activity-card-top">
              <span className="activity-icon"><Snowflake size={19} /></span>
              <span className="activity-count">{foundLights.length} / 5</span>
            </div>
            <h3>Огоньки в снегу</h3>
            <p>В сумерках затерялись пять маленьких огоньков. Найди их все.</p>
            <div className="firefly-field" aria-label="Пять огоньков">
              {lights.map((light) => (
                <button
                  className={`firefly ${foundLights.includes(light) ? 'is-found' : ''}`}
                  key={light}
                  type="button"
                  onClick={() => toggleLight(light)}
                  aria-label={foundLights.includes(light) ? 'Огонёк найден' : 'Найти огонёк'}
                  disabled={foundLights.includes(light)}
                >
                  <i />
                </button>
              ))}
            </div>
            <div className="activity-status">{foundLights.length === 5 ? 'Все огоньки снова светятся.' : 'Ищи маленькие золотые искры.'}</div>
          </article>

          <article className="activity-card activity-card--tracks">
            <div className="activity-card-top">
              <span className="activity-icon"><Footprints size={19} /></span>
              <span className="activity-count">{foundTracks.length} / 3</span>
            </div>
            <h3>Чьи это следы?</h3>
            <p>Кто-то пробежал по тропинке. Проверь три отпечатка.</p>
            <div className="tracks-field">
              {tracks.map((track, index) => (
                <button
                  className={`track-mark track-mark--${track} ${foundTracks.includes(track) ? 'is-found' : ''}`}
                  key={track}
                  type="button"
                  onClick={() => tapTrack(track)}
                  disabled={foundTracks.includes(track)}
                  aria-label={`След ${index + 1}`}
                >
                  <Footprints size={24} strokeWidth={1.4} />
                </button>
              ))}
            </div>
            <div className="activity-status">{foundTracks.length === 3 ? 'Следы ведут прямо к домику.' : 'Кажется, следы совсем свежие.'}</div>
          </article>

          <article className="activity-card activity-card--wish">
            <div className="activity-card-top">
              <span className="activity-icon"><Sparkles size={19} /></span>
              <span className="activity-count">по желанию</span>
            </div>
            <h3>Оставь желание</h3>
            <p>У леса хорошая память. Можно доверить ему одно маленькое желание.</p>
            {wishSaved ? (
              <div className="wish-saved"><span>Записано на снежинке</span><strong>{wish}</strong><button type="button" onClick={() => setWishSaved(false)}>Изменить</button></div>
            ) : (
              <form className="wish-form" onSubmit={(event) => { event.preventDefault(); if (wish.trim()) setWishSaved(true); }}>
                <textarea value={wish} onChange={(event) => setWish(event.target.value)} maxLength={120} placeholder="Пусть этой зимой..." aria-label="Твоё желание" />
                <button type="submit" disabled={!wish.trim()}>Сохранить желание</button>
              </form>
            )}
            <div className="activity-status">Это останется только на этой странице.</div>
          </article>
        </div>
        <div className="activities-outro">Когда будешь готова, огонёк покажет дорогу дальше.</div>
        <a className="activities-next" href="#gift">Идём к домику <span>↓</span></a>
      </div>
    </section>
  );
}
