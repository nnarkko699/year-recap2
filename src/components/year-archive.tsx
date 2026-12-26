import { useEffect } from "react";
import { bootYearArchive } from "@/year-boot";

export function YearArchive() {
  useEffect(() => {
    try {
      return bootYearArchive();
    } catch (error) {
      console.error(error);
      const err = document.querySelector("#err");
      if (err) err.textContent = error instanceof Error ? error.stack || error.message : String(error);
      return undefined;
    }
  }, []);

  return (
    <>
      <canvas id="snow" aria-hidden="true" />
      <div className="holiday-sparkles" aria-hidden="true">
        <i style={{ left: "8%", top: "19%", ["--t" as string]: "3.8s", ["--d" as string]: "-1s" }} />
        <i style={{ left: "22%", top: "62%", ["--t" as string]: "4.7s", ["--d" as string]: "-2s" }} />
        <i style={{ left: "48%", top: "12%", ["--t" as string]: "3.2s", ["--d" as string]: "-.5s" }} />
        <i style={{ left: "76%", top: "28%", ["--t" as string]: "5s", ["--d" as string]: "-3s" }} />
        <i style={{ left: "91%", top: "70%", ["--t" as string]: "4.1s", ["--d" as string]: "-1.7s" }} />
        <i style={{ left: "65%", top: "84%", ["--t" as string]: "3.5s", ["--d" as string]: "-2.3s" }} />
      </div>

      <section id="login" aria-label="Вход в архив">
        <form className="login-card" id="loginForm" autoComplete="off" noValidate>
          <h1>YEAR RECAP</h1>
          <p className="login-chats">archive chats</p>
          <label className="sr-only" htmlFor="user">
            Электронная почта
          </label>
          <input
            className="field login-email"
            id="user"
            name="email"
            type="email"
            placeholder="Ваш email"
            autoComplete="email"
            required
          />
          <div className="login-row">
            <label className="sr-only" htmlFor="pass">
              Пароль
            </label>
            <input
              className="field"
              id="pass"
              name="pass"
              type="password"
              placeholder="Пароль"
              autoComplete="current-password"
              required
            />
            <button id="bulb" type="button" aria-label="Показать подсказку" aria-pressed="false">
              <img className="off" src="/year/bulb-off.webp" alt="" />
              <img className="on" src="/year/bulb-on.webp" alt="" />
            </button>
          </div>
          <div id="hint" aria-live="polite">
            привет,ты мне нравишься. мяу
          </div>
          <div id="err" role="alert" />
          <button className="login-submit" type="submit">
            LOG IN
          </button>
          <p className="login-year">• 2026–2027</p>
        </form>
      </section>

      <div id="site" hidden>
        <div className="maket-blobs" aria-hidden="true">
          <div className="blob b1" />
          <div className="blob b2" />
          <div className="blob b3" />
        </div>
        <div id="ffs" aria-hidden="true" />
        <div className="progress" aria-hidden="true">
          <span id="progressBar" />
        </div>
        <header className="topbar">
          <button className="nav-out" id="logout" type="button">
            Выйти
          </button>
        </header>
        <div id="dots" />

        <main id="top">
          <div className="wrap">
            <section className="cover-page cover-maket" id="cover" aria-labelledby="heroTitle">
              <h1 id="heroTitle" className="sr-only">
                Итоги года 2026 2027
              </h1>
              <div className="cover-frame">
                <img className="cover-shot" src="/year/cover-sent.png" alt="" />
                <button className="cover-hit" id="openArchive" type="button">
                  ОТКРЫТЬ
                </button>
              </div>
            </section>

            <div id="archivePage" className="deck maket" hidden>
              <canvas id="recapCanvas" width={1600} height={2000} hidden />
              <section className="screen is-active tone" id="numbers">
                <p className="rv">За такой короткий промежуток времени вы написали друг другу целых</p>
                <div className="count-block rv">
                  <div className="big gold count display-num" data-to="33370">
                    0
                  </div>
                  <p className="count-caption">сообщений</p>
                </div>
              </section>
              <section className="screen tone" id="laughs">
                <div className="big gold count display-num rv" data-to="2526">
                  0
                </div>
                <p className="rv">сообщений содержали</p>
                <h2 className="rv">АХЫХЫЗВЖСЖ</h2>
                <p className="joke-plain rv">зая, рот сильна бобо?(</p>
              </section>
              <section className="screen tone" id="beginning">
                <h2 className="rv">С чего всё началось?</h2>
                <p className="rv">Вашими первыми сообщениями были :</p>
                <div className="line rv" />
                <div className="date-gold rv">22.06.26</div>
                <div className="chat">
                  <div className="glass bub me rv">привеет роднойй<small>15:04</small></div>
                  <div className="glass bub you rv">привета<small>15:04</small></div>
                </div>
              </section>
              <section className="screen tone" id="word-section">
                <h2 className="rv">Слово года</h2>
                <p className="rv">Этим словом можно описать ваш год</p>
                <div className="big gold word-hero rv">БЛЯТЬ</div>
                <p className="word-times rv">1 353 раз</p>
              </section>
              <section className="screen tone" id="inside">
                <h2 className="rv">Самые популярные фразы</h2>
                <p className="rv lead">Нажми на слово — и увидишь, сколько раз оно появлялось в переписке.</p>
                <div id="rank" className="rank-rows" />
              </section>
              <section className="screen tone" id="questions">
                <h2 className="rv">Самые интересные <i className="gold">вопросы года.</i></h2>
                <p className="rv lead">Вопросы, за которыми, наверное, скрывалось куда больше смысла, чем просто рофл. Ну или вы просто долбоёбы, хз.</p>
                <div className="q-list">
                  <div className="glass q rv">мы че встр?</div>
                  <div className="glass q rv">давай инцест брат?</div>
                  <div className="glass q rv">рот до сих пор болит?</div>
                  <div className="glass q rv">что тебе больше нравится, ебать или быть выебанным?</div>
                </div>
              </section>
              <section className="screen tone" id="achievement">
                <p className="rv kicker">МОМЕНТ ГОДА</p>
                <h2 className="rv gold-title">ГЛАВНОЕ ДОСТИЖЕНИЕ ГОДА</h2>
                <div className="glass moment-frame rv">
                  <img className="moment" src="/year/IMG_8970.jpeg" alt="Картинка момента года" />
                </div>
                <p className="rv hit">МОГНУЛИ ВСЕХ ПИДОРОВ</p>
                <p className="rv">Люди пешки, скибидидопдоп, пельмешке.</p>
              </section>
              <section className="screen tone" id="facts">
                <h2 className="rv">Ни одной сплетни<br />не прошло мимо вас</h2>
                <div className="line rv" />
                <p className="rv fact-line">вы общались тупа на языке фактов</p>
              </section>
              <section className="screen tone" id="dox">
                <h2 className="rv dox-lines">А помните группу<br />под названием<br /><span className="gold">«ДОКС СВАТ»</span>?</h2>
                <p className="rv lead">Вы активничали в ней целых 3 дня, но так и не добились появления новой пары — Хуш и Алёна. Теперь им, пожалуй, потребуется только психолог.</p>
                <button className="glass pill gb rv" id="psych" type="button">скинуться на психолога</button>
                <p className="donate" id="donate" hidden>
                  СПАСИБО ЗА ДОНАТ
                </p>
              </section>
              <section className="screen tone" id="family">
                <img className="heart-hands rv" src="/year/heart-hands.webp" alt="" />
                <h2 className="rv gold-title">ВЫ НЕ ОДНИ</h2>
                <p className="rv">Удочерив Полину, вы обрели семью и создали собственный семейный чат.</p>
              </section>
              <section className="screen tone" id="future-letters">
                <img className="env-mini rv" src="/year/envelope-maket.png" alt="" />
                <p className="rv">Прикинь, ты можешь написать письма в будущее… ахует</p>
                <div className="glass form rv">
                  <div className="tabs" id="letterTabs" role="tablist">
                    <button className="tab pill on" type="button" data-letter="self">себе</button>
                    <button className="tab pill" type="button" data-letter="each">друг другу</button>
                    <button className="tab pill" type="button" data-letter="shared">общее</button>
                  </div>
                  <textarea id="letterBody" placeholder="мяу мяу мяу" />
                  <div className="vers" id="letterVersions" />
                  <div className="acts">
                    <button className="glass pill gb" id="saveFutureLetters" type="button">Отправить</button>
                    <button className="glass pill sk" id="skipLetters" type="button">Пропустить</button>
                  </div>
                  <span className="letters-status" id="lettersStatus" aria-live="polite" />
                </div>
                <p className="rv deadline">Писать, править и отправлять письма можно до 00:00 7 января 2027 года. Письма придут к вам в 00:00 1 января 2028 года на вашу эл. почту, указанную в логине.</p>
              </section>
              <section className="screen tone" id="finale">
                <div id="sky" aria-hidden="true" />
                <p className="gold kicker">И САМОЕ ГЛАВНОЕ</p>
                <h2>Этот Новый год мы встретили вместе.</h2>
                <canvas id="finaleCanvas" className="finale-canvas rv" aria-label="Котята идут к ёлке" />
                <p className="gold fin-line" id="finalMessage">
                  {"ЕЩЁ ОДИН ГОД, КОТОРЫЙ МЫ СДЕЛАЕМ ОСОБЕННЫМ".split("").map((ch, index) => (
                    <span className="ch" key={index} style={{ ["--i" as string]: String(index) }}>
                      {ch}
                    </span>
                  ))}
                </p>
                <p className="fin-line" id="finalAfter">
                  И пусть впереди будет ещё больше поводов быть счастливыми.
                </p>
                <a className="recap-download" href="/year/itogi-card.png" download="itogi-goda.png">
                  скачать пнг с вашими итогами года
                </a>
                <button className="paw-button" id="paw" type="button" disabled aria-label="Открыть письмо">
                  <img src="/year/paw-anim.webp" alt="" />
                </button>
              </section>
            </div>
          </div>
        </main>
        <footer className="footer">
          <div className="wrap footer-inner">
            <span>• 2026–2027</span>
          </div>
        </footer>
      </div>

      <div id="posterOverlay" hidden>
        <img id="posterShot" alt="Картинка с итогами" />
        <p>Зажми картинку, чтобы сохранить в фото</p>
        <button className="glass pill sk" id="closePoster" type="button">
          Закрыть
        </button>
      </div>

      <div id="mail" hidden role="dialog" aria-modal="true" aria-label="Письмо пока пустое">
        <button className="letter-close" id="closeMail" type="button" aria-label="Закрыть письмо">
          ×
        </button>
        <article className="letter-window">
          <p className="letter-small">Лапкой</p>
          <h3 id="letterTitle">Письмо</h3>
          <div className="letter-text" id="letterText" />
        </article>
      </div>
    </>
  );
}
