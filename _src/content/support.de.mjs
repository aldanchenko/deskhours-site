// support.html is the Support URL for App Store Connect — keep the path.
// Menu names are the app's own (lib/l10n/app_de.arb in the app repo).

export default c => {
  const faq = [
    [`Wie kündige oder ändere ich mein Abo?`,
      `Öffne in Desk Hours <strong>Einstellungen → Desk Hours Pro → Abo verwalten</strong> oder geh in der Einstellungen-App zu den Abos deines Apple Accounts. Kündige mindestens 24 Stunden vor dem Verlängerungsdatum; kündigst du während des kostenlosen Testzeitraums, wird dir nichts berechnet.`],
    [`Ich habe Pro bezahlt, aber es ist noch gesperrt`,
      `Öffne <strong>Einstellungen → Desk Hours Pro</strong> und tippe auf <strong>Käufe wiederherstellen</strong>, angemeldet mit dem Apple Account, mit dem du gekauft hast. Bleibt es gesperrt, schreib an ${c.email} mit der Bestellnummer aus deiner Apple-Rechnung.`],
    [`Wie ändere ich die Sprache der App?`,
      `Geh zu <strong>Einstellungen → Sprache</strong> und wähle „System“ oder eine von sieben Sprachen: English, Deutsch, Español, Français, Português, Русский oder Українська. Die App wechselt sofort, und mit ihr die Widgets und die Live-Aktivität.`],
    [`Ich habe vergessen, den Timer zu stoppen`,
      `Desk Hours bemerkt einen Timer, der weitergelaufen ist, und fragt unter „Heute“, wann du aufgehört hast; nichts danach zählt. Jede Sitzung lässt sich auch unter <strong>Sitzungen</strong> bearbeiten.`],
    [`Ich habe vergessen, den Timer zu starten`,
      `Öffne <strong>Sitzungen</strong>, tippe auf <strong>+</strong> und gib an, wann du angefangen und aufgehört hast.`],
    [`Wie funktioniert die Synchronisierung?`,
      `Mit Desk Hours Pro und eingeschalteter <strong>iCloud-Synchronisierung</strong> in den Einstellungen reisen dein Timer, deine Ziele, freien Tage, Tags und die Sitzungen der letzten 13 Monate durch deine eigene iCloud zwischen iPhone und iPad. Es gibt keinen Account in der App und keinen Server von uns.`],
    [`Wie ziehe ich meine Daten auf ein neues Gerät um?`,
      `Tippe unter <strong>Einstellungen → Deine Daten</strong> auf <strong>Sichern</strong>, um alles in einer Datei zu speichern. Auf dem neuen Gerät ergänzt <strong>Aus Backup wiederherstellen</strong>, was fehlt, und löscht nichts.`],
    [`Die Erinnerungen kommen nicht an`,
      `Prüfe in der Einstellungen-App → Mitteilungen, ob Mitteilungen für Desk Hours erlaubt sind. Die Erinnerungen werden auf deinem Gerät geplant, sie kommen also auch bei geschlossener App.`],
    [`Kann ich eine Funktion vorschlagen oder einen Fehler melden?`,
      `Sehr gern – schreib an ${c.email}. Jede Nachricht wird gelesen.`],
  ];
  return {
    title: 'Support — Desk Hours',
    description: 'Hilfe zu Desk Hours: Pro und Abos, einen Kauf wiederherstellen, die Sprache der App, Synchronisierung, Backups und wie du den Entwickler erreichst.',
    lastmod: '2026-12-18',
    faq,
    body: `
<section class="page-header">
  <div class="container">
    <h1>Support</h1>
    <p>Fragen, Fehlermeldungen und Ideen sind willkommen.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="container container--text">
    <div class="support-grid">
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">✉️</div>
        <h2>Schreib dem Entwickler</h2>
        <p>Eine Frage, ein Fehler oder eine Idee – schreib, und du bekommst eine Antwort, meist innerhalb von ein, zwei Werktagen.</p>
        ${c.email}
      </div>
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">🔄</div>
        <h2>Desk Hours Pro wiederherstellen</h2>
        <p>Neues iPhone oder App neu installiert? Öffne <strong>Einstellungen → Desk Hours Pro</strong> und tippe auf <strong>Käufe wiederherstellen</strong>.</p>
      </div>
    </div>
    <h2 class="faq-title">Häufige Fragen</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
};
