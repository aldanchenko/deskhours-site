// German home page. Same promises as home.en.mjs (read its notes first); the
// app's own words are in lib/l10n/app_de.arb in the app repo. Addresses the
// reader as «du», like the app.

const faq = [
  ['Ist Desk Hours kostenlos?',
    'Ja. Der Timer, Tages-, Wochen- und Monatsziele, die Erinnerungen, Widgets und die letzten 30 Tage Verlauf sind dauerhaft kostenlos. Desk Hours Pro bringt deinen ganzen Verlauf, Tags, Grenzen, das Überstundenkonto, die Feierabendzeit, die iCloud-Synchronisierung und mehr.'],
  ['Wie funktioniert Pro?',
    'Wähle ein Jahresabo, das mit einem kostenlosen Testzeitraum beginnt, oder kauf Pro einmal und behalte es. Beides schaltet Pro auf deinem iPhone und iPad frei. Ein Abo kannst du jederzeit in den Abos deines Apple Accounts kündigen.'],
  ['Was passiert mit meinen Daten, wenn Pro endet?',
    'Nichts wird gelöscht. Die Pro-Funktionen pausieren, und dein Verlauf, deine Tags und freien Tage sind wieder da, sobald du Pro wieder hast.'],
  ['Brauche ich einen Account?',
    'Nein. Keine Registrierung, keine Analysen, keine Werbung. Deine Stunden bleiben auf deinem Gerät; mit der iCloud-Synchronisierung reisen sie durch deine eigene iCloud, und wir sehen sie nie.'],
  ['Gibt es Desk Hours für den Mac?',
    'Noch nicht. Desk Hours gibt es heute für iPhone und iPad; eine Mac-Version mit dem Timer in der Menüleiste ist unterwegs.'],
  ['Kann ich damit Kunden abrechnen?',
    'Es ist kein Abrechnungstool: Es gibt keine Stundensätze und keine Rechnungen. Tags zeigen, wie viel Zeit jedes Projekt oder jeder Kunde gebraucht hat, und der CSV-Export gibt dir jede Sitzung in einer Tabelle.'],
];

export default c => ({
  appName: 'Desk Hours: Zeiterfassung',
  title: 'Desk Hours — Zeiterfassung, die dir sagt, wann Schluss ist',
  description: 'Erfasse deine Arbeitszeit auf iPhone und iPad mit einem Tagesziel und bekomme einen Hinweis, wenn Feierabend ist. Ohne Account, ohne Werbung.',
  lastmod: '2026-12-18',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">App für iPhone &amp; iPad</p>
      <h1 class="hero__title">Der Arbeitszeit-Tracker, <span class="accent">der dir sagt, wann Schluss ist</span></h1>
      <p class="hero__subtitle">
        Setz dir ein Tagesziel und starte den Timer. Desk Hours misst die Zeit, während du arbeitest – ein Hinweis eine
        halbe Stunde vor deinem Ziel und einer, wenn du es erreichst, auch bei geschlossener App. Nie eine Erinnerung, mehr zu arbeiten.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Kostenlos nutzbar · Kein Account · Keine Werbung</p>
    </div>
    <div class="hero__media">
      ${c.shot('running', 'Heute in Desk Hours: Der Timer läuft, der Ring füllt sich bis zum Tagesziel', 'shot--hero')}
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">Ein Ring, ein Ziel</h2>
      <p class="lead">
        Der Ring unter „Heute“ füllt sich, während du arbeitest. Pause fürs Mittagessen, Stopp, wenn du fertig bist; eine
        Sitzung, die über Mitternacht läuft, wird auf beide Tage aufgeteilt, und einen vergessenen Timer korrigierst du mit einem Tippen.
      </p>
      <p class="lead">
        Ist das Ziel erreicht, sagt Desk Hours es dir – und hilft dir, den Tag hinter dir zu lassen,
        mit einem kurzen Plan für morgen.
      </p>
    </div>
    <ul class="checks">
      <li>Tages-, Wochen- und Monatsziele, gezählt an deinen Arbeitstagen</li>
      <li>Wochenbilanz: An einem Tag mehr gearbeitet? Der Rest der Woche wird leichter</li>
      <li>Eine Erinnerung zum Abschließen vor dem Ziel oder der Feierabendzeit</li>
      <li>Der laufende Timer auf dem Sperrbildschirm, während du arbeitest</li>
    </ul>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Alles für einen Arbeitstag mit Ende</h2>
    <p class="section-subtitle">Ein Timer, ein Ziel und ein Hinweis – und was es braucht, damit die Arbeit in ihren Stunden bleibt.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">⏱️</div>
        <h3>Ein Timer mit Ziel</h3>
        <p>Start, Pause, Stopp. Der Ring zeigt den heutigen Tag im Verhältnis zu deinem Tagesziel.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔔</div>
        <h3>Ein Hinweis zum Aufhören</h3>
        <p>Ein Hinweis eine halbe Stunde vor deinem Ziel und einer, wenn du es erreichst – geplant auf deinem Gerät, also auch bei geschlossener App.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌅</div>
        <h3>Feierabend</h3>
        <p>Ist das Ziel erreicht: was du heute geschafft hast und ein paar Dinge für morgen, notiert, damit sie warten können.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📅</div>
        <h3>Sitzungen</h3>
        <p>Jede Arbeitsphase nach Tagen. Vergessene Zeit nachtragen, Beginn oder Ende korrigieren, auf jeden Tag zurückblicken.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📊</div>
        <h3>Statistik</h3>
        <p>Deine Woche und dein Monat in Stunden, Tag für Tag, im Vergleich zu deinen Zielen.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌙</div>
        <h3>Grenzen <span class="plan__tag">Pro</span></h3>
        <p>Wie oft die Arbeit in Abende und freie Tage überschwappt, wie lang deine Tage dauern und wann sie enden.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌳</div>
        <h3>Überstundenkonto <span class="plan__tag">Pro</span></h3>
        <p>Überstunden sammeln sich über Wochen – mach aus einem vollen Tag davon einen freien Tag.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🏷️</div>
        <h3>Tags <span class="plan__tag">Pro</span></h3>
        <p>Versieh Arbeit mit Tags nach Projekt oder Kunde, auch zwei auf einmal, und sieh, wohin die Stunden der Woche oder des Monats gingen. Gib einem Tag Stunden pro Woche, und Desk Hours sagt dir, wenn sie erreicht sind.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛑</div>
        <h3>Feierabendzeit <span class="plan__tag">Pro</span></h3>
        <p>Eine Erinnerung, wann der Arbeitstag enden soll, egal wie viele Stunden es sind, und eine Nachfrage, bevor du an einem freien Tag arbeitest.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Widgets und Siri</h3>
        <p>Widgets für Home- und Sperrbildschirm, der laufende Timer auf dem Sperrbildschirm und in der Dynamic Island, eine Taste im Kontrollzentrum und Siri.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Fokus mit Pausen</h3>
        <p>Fokusintervalle mit kurzen und langen Pausen im Pomodoro-Stil, direkt im Ring. Pausen zählen als Arbeit.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛡️</div>
        <h3>Weniger Ablenkung</h3>
        <p>Wähle Apps, die gesperrt bleiben, solange der Timer läuft: drei kostenlos, beliebig viele mit Pro.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🖼️</div>
        <h3>Teile deinen Tag</h3>
        <p>Ein Bild von heute oder einem früheren Tag – Stunden, Sitzungen, Serie –, wenn du magst, mit einem deiner Fotos dahinter.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Privat</h3>
        <p>Kein Account, keine Analysen, keine Werbung. Deine Stunden bleiben auf deinem Gerät. Auf Deutsch, Englisch, Spanisch, Französisch, Portugiesisch, Russisch und Ukrainisch.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">So sieht es aus</h2>
    <p class="section-subtitle">Ruhige Bildschirme, die den Tag zeigen, kein Dashboard.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Bildschirmfotos">
    <div class="screenshots__track">
      ${c.shot('today', 'Heute: der Ring des Tagesziels und die Woche bisher')}
      ${c.shot('running', 'Der laufende Timer mit Tags für zwei Projekte')}
      ${c.shot('sessions', 'Sitzungen: jede Arbeitsphase eines Tages')}
      ${c.shot('stats', 'Statistik: die Stunden dieser Woche im Vergleich zum Ziel')}
      ${c.shot('tags', 'Statistik nach Tag für den Monat')}
      ${c.shot('end-of-day', 'Feierabend: Ziel erreicht')}
      ${c.shot('plan', 'Ein Plan für morgen, notiert')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Für wen</h2>
      <p>Für Freiberufler, alle im Homeoffice und alle, deren Büro dort ist, wo der Laptop steht – und die oft noch weitermachen, wenn der Tag längst vorbei sein sollte.</p>
    </div>
    <div class="panel">
      <h2>Was es nicht ist</h2>
      <p>Kein Abrechnungstool: keine Stundensätze, keine Rechnungen, keine Kunden einzurichten. Auch kein Produktivitätsbooster – es zählt deine Stunden, damit du aufhören kannst, nicht um mehr herauszuholen.</p>
      <p>Gebaut von einem unabhängigen Entwickler.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Kostenlos nutzbar, Pro, wenn du mehr willst</h2>
    <p class="section-subtitle">Der kostenlose Teil ist der ganze Arbeitsalltag, keine Demo.</p>
    <div class="plans">
      <div class="plan">
        <h3>Kostenlos</h3>
        <ul class="checks checks--small">
          <li>Timer, Tages-, Wochen- und Monatsziele</li>
          <li>Der Hinweis zum Aufhören und die Erinnerung zum Abschließen</li>
          <li>Feierabend und ein Plan für morgen</li>
          <li>Die Sitzungen der letzten 30 Tage</li>
          <li>Widgets, Live-Aktivität, Kontrollzentrum, Siri</li>
          <li>Fokusintervalle und 3 gesperrte Apps</li>
          <li>Backup und Wiederherstellung</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Desk Hours Pro <span class="plan__tag">jährlich oder einmalig</span></h3>
        <ul class="checks checks--small">
          <li>Dein ganzer Verlauf</li>
          <li>Tags mit Stunden pro Woche und die Karte „Grenzen“</li>
          <li>Überstundenkonto und freie Tage</li>
          <li>Feierabendzeit und „Freie Tage freihalten“</li>
          <li>iCloud-Synchronisierung und CSV-Export</li>
          <li>Beliebig viele Apps, Kategorien und Websites sperren</li>
          <li>Ein Jahresabo mit kostenlosem Testzeitraum oder ein einmaliger Kauf</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="container container--text">
    <h2 class="section-title">Fragen</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container cta-section__inner">
    <img src="${c.root}assets/img/icon-128.png" width="72" height="72" alt="" class="cta-section__icon">
    <h2>Pünktlich Feierabend machen</h2>
    <p>Kostenlos nutzbar. Kein Account nötig.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
