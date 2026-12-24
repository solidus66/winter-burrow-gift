import { useState } from 'react';
import { ArrowDown, Footprints, Sparkles, Snowflake } from 'lucide-react';
import ActivityArt from '../components/ActivityArt';

const lights = [0, 1, 2, 3, 4];
const tracks = [0, 1, 2, 3, 4];
const correctTrack = 3;
const trackNames = ['Вариант первый', 'Вариант второй', 'Вариант третий', 'Вариант четвёртый', 'Вариант пятый'];

export default function ActivitiesSection() {
  const [foundLights, setFoundLights] = useState<number[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<number | null>(null);
  const [wish, setWish] = useState('');
  const [wishSaved, setWishSaved] = useState(false);

  const findLight = (light: number) => {
    setFoundLights((current) => current.includes(light) ? current : [...current, light]);
  };

  const chooseTrack = (track: number) => setSelectedTrack(track);

  return (
    <div className="journey-chapters" id="activities">
      <section className="journey-chapter journey-chapter--lights" aria-labelledby="lights-title">
        <div className="chapter-art chapter-art--lights"><ActivityArt scene="lights" /></div>
        <div className="chapter-copy">
          <div className="chapter-kicker"><Snowflake size={16} /> Глава вторая · Потерянные огоньки</div>
          <h2 id="lights-title">Потерянные<br /><em>огоньки</em></h2>
          <div className="chapter-story">
            <p>Пока ты шла по лесной тропинке, впереди послышался тихий звон. На снегу мерцали маленькие золотистые искры.</p>
            <p>Кажется, кто-то обронил их по дороге к домику. Без этих огоньков лесная тропинка станет совсем тёмной, а дорогу домой будет непросто найти.</p>
            <p>Может, соберём их, пока они не скрылись под свежим снегом?</p>
          </div>
          <div className="light-game">
            <div className="chapter-game-heading"><span>Найдено огоньков</span><strong>{foundLights.length} / 5</strong></div>
            <div className="light-game-field" aria-label="Найди пять огоньков">
              {lights.map((light) => (
                <button key={light} type="button" className={'hidden-light hidden-light--' + light + (foundLights.includes(light) ? ' is-found' : '')} onClick={() => findLight(light)} disabled={foundLights.includes(light)} aria-label={'Огонёк ' + (light + 1)}>
                  <i />
                </button>
              ))}
            </div>
            <p className="game-feedback" aria-live="polite">{foundLights.length === 5 ? 'Все пять огоньков снова светятся. Тропинка стала заметнее.' : 'Они спрятались среди снега и веток. Попробуй найти каждый.'}</p>
          </div>
          <a className="chapter-next" href="#tracks">Продолжить путь <ArrowDown size={16} /></a>
          <a className="chapter-skip" href="#tracks">Можно просто идти дальше</a>
        </div>
      </section>

      <section className="journey-chapter journey-chapter--tracks" id="tracks" aria-labelledby="tracks-title">
        <div className="chapter-art chapter-art--tracks"><ActivityArt scene="tracks" /></div>
        <div className="chapter-copy">
          <div className="chapter-kicker"><Footprints size={16} /> Глава третья · Таинственные следы</div>
          <h2 id="tracks-title">Таинственные<br /><em>следы</em></h2>
          <div className="chapter-story">
            <p>Освещённая тропинка привела тебя к небольшой поляне. На свежем снегу виднеются несколько цепочек следов. Кто-то совсем недавно пробегал здесь.</p>
            <p>Следы разбегаются в разные стороны, петляют между деревьями и теряются среди сугробов. Но одна из дорожек, кажется, ведёт к едва заметному отсюда уютному домику.</p>
            <p>Как думаешь, какая тропа приведёт тебя к домику?</p>
          </div>
          <div className="track-game">
            <div className="chapter-game-heading"><span>Выбери тропу к домику</span><strong>5 дорожек</strong></div>
            <div className="track-choices">
              {tracks.map((track) => (
                <button key={track} type="button" className={'track-choice track-choice--' + track + (selectedTrack === track ? ' is-selected' : '') + (selectedTrack === track && track === correctTrack ? ' is-correct' : '')} onClick={() => chooseTrack(track)} disabled={selectedTrack === correctTrack} aria-pressed={selectedTrack === track}>
                  <span className="track-choice-number">0{track + 1}</span>
                  <Footprints size={26} strokeWidth={1.5} />
                  <span>{trackNames[track]}</span>
                </button>
              ))}
            </div>
            <p className="game-feedback" aria-live="polite">{selectedTrack === correctTrack ? 'Верно. Эта тропа привела тебя прямо к уютному домику.' : selectedTrack !== null ? 'Похоже, эта тропа уводит в сторону. Попробуем другую?' : 'Пять цепочек следов переплетаются на поляне. Только одна тропа ведёт к домику.'}</p>
          </div>
          <a className="chapter-next" href="#wish">Пойти дальше <ArrowDown size={16} /></a>
          <a className="chapter-skip" href="#wish">Можно не разгадывать и идти дальше</a>
        </div>
      </section>

      <section className="journey-chapter journey-chapter--wish" id="wish" aria-labelledby="wish-title">
        <div className="chapter-art chapter-art--wish"><ActivityArt scene="wish" /></div>
        <div className="chapter-copy">
          <div className="chapter-kicker"><Sparkles size={16} /> Глава четвёртая · Желание под снегом</div>
          <h2 id="wish-title">Желание<br /><em>под снегом</em></h2>
          <div className="chapter-story">
            <p>Кажется, мы почти добрались. Совсем рядом виднеется уютный домик, из трубы поднимается тонкая струйка дыма, а в окнах мерцает тёплый свет.</p>
            <p>Перед самым порогом ты замечаешь маленькую записку. Она почти скрылась под снегом. На ней написано, что зимний лес умеет хранить самые заветные желания.</p>
            <p>Может, оставим ему одно?</p>
          </div>
          <div className="wish-game">
            {wishSaved ? (
              <div className="wish-confirmation" aria-live="polite">
                <span>Желание доверено зимнему лесу</span>
                <strong>{wish}</strong>
                <button type="button" onClick={() => setWishSaved(false)}>Изменить записку</button>
              </div>
            ) : (
              <form className="wish-note-form" onSubmit={(event) => { event.preventDefault(); if (wish.trim()) setWishSaved(true); }}>
                <label htmlFor="winter-wish">Запиши желание на маленькой записке</label>
                <textarea id="winter-wish" value={wish} onChange={(event) => setWish(event.target.value)} maxLength={180} placeholder="Пусть этой зимой..." />
                <button type="submit" disabled={!wish.trim()}>Оставить желание</button>
              </form>
            )}
            <p className="game-feedback">Это останется только на этой странице.</p>
          </div>
          <a className="chapter-next" href="#gift">Подойти к домику <ArrowDown size={16} /></a>
          <a className="chapter-skip" href="#gift">Можно оставить записку пустой</a>
        </div>
      </section>
    </div>
  );
}