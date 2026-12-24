import { ArrowDownToLine, CheckCircle2, Library, LogIn } from 'lucide-react';

const steamDownload = 'https://store.steampowered.com/about/';

export default function SteamGuideSection() {
  return (
    <section className="steam-guide" id="steam-guide" aria-labelledby="steam-guide-title">
      <div className="steam-guide-inner">
        <div className="steam-guide-heading">
          <div className="steam-guide-kicker">Небольшая инструкция</div>
          <h2 id="steam-guide-title">Как попасть<br /><em>в свой зимний мир</em></h2>
          <p>Всего три шага отделяют тебя от маленького домика среди заснеженного леса.</p>
        </div>

        <div className="steam-steps">
          <article className="steam-step">
            <div className="steam-step-copy">
              <span className="steam-step-number">01</span>
              <div className="steam-step-icon"><ArrowDownToLine size={20} /></div>
              <h3>Установи Steam</h3>
              <p>Скачай приложение с официального сайта и установи его на компьютер.</p>
              <a className="steam-download" href={steamDownload} target="_blank" rel="noreferrer">Скачать Steam <ArrowDownToLine size={15} /></a>
            </div>
            <div className="steam-shot steam-shot--one" aria-label="Место для скриншота загрузки Steam">
              <div className="steam-shot-placeholder"><span>01</span><strong>Скриншот загрузки Steam</strong><small>Позже здесь появится изображение</small></div>
            </div>
          </article>

          <article className="steam-step">
            <div className="steam-step-copy">
              <span className="steam-step-number">02</span>
              <div className="steam-step-icon"><LogIn size={20} /></div>
              <h3>Войди в аккаунт</h3>
              <p>Используй логин и пароль, которые спрятаны на открытке. Они уже ждут тебя.</p>
            </div>
            <div className="steam-shot steam-shot--two" aria-label="Место для скриншота входа в Steam">
              <div className="steam-shot-placeholder"><span>02</span><strong>Скриншот окна входа</strong><small>Позже здесь появится изображение</small></div>
            </div>
          </article>

          <article className="steam-step">
            <div className="steam-step-copy">
              <span className="steam-step-number">03</span>
              <div className="steam-step-icon"><Library size={20} /></div>
              <h3>Найди игру в библиотеке</h3>
              <p>Открой библиотеку Steam, выбери Winter Burrow и нажми «Установить».</p>
            </div>
            <div className="steam-shot steam-shot--three" aria-label="Место для скриншота библиотеки Steam">
              <div className="steam-shot-placeholder"><span>03</span><strong>Скриншот Winter Burrow в библиотеке</strong><small>Позже здесь появится изображение</small></div>
            </div>
          </article>
        </div>
        <div className="steam-guide-note"><CheckCircle2 size={17} /> Всё готово. Осталось устроиться поудобнее и отправиться в путь.</div>
        <a className="steam-guide-next" href="#epilogue">Кажется, это ещё не всё <span>↓</span></a>
      </div>
    </section>
  );
}
