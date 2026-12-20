// support.html is the Support URL for App Store Connect — keep the path.
// Menu names are the app's own (lib/l10n/app_en.arb in the app repo).

export default c => {
  const faq = [
    ['How do I cancel or change my subscription?',
      'In Desk Hours open <strong>Settings → Desk Hours Pro → Manage Subscription</strong>, or go to your Apple Account’s subscriptions in the Settings app. Cancel at least 24 hours before the renewal date; if you cancel during the free trial, you aren’t charged.'],
    ['I paid for Pro, but it is still locked',
      `Open <strong>Settings → Desk Hours Pro</strong> and tap <strong>Restore Purchases</strong>, signed in with the Apple Account you bought it with. If it stays locked, email ${c.email} with the order number from your Apple receipt.`],
    ['How do I change the app language?',
      'Go to <strong>Settings → Language</strong> and choose System or one of seven languages: English, German, Spanish, French, Portuguese, Russian or Ukrainian. The app switches at once, and so do its widgets and Live Activity.'],
    ['I forgot to stop the timer',
      'Desk Hours notices a timer that ran on and asks on Today when you finished; nothing after that time counts. Any session can also be edited in <strong>Sessions</strong>.'],
    ['I forgot to start the timer',
      'Open <strong>Sessions</strong>, tap <strong>+</strong> and set when you started and finished.'],
    ['How does sync work?',
      'With Desk Hours Pro and <strong>iCloud Sync</strong> on in Settings, your timer, goals, days off, tags and the last 13 months of sessions travel through your own iCloud between your iPhone and iPad. There is no account in the app and no server of ours.'],
    ['How do I move my data to a new device?',
      'In <strong>Settings → Your data</strong>, tap <strong>Back Up</strong> to save everything to one file. On the new device, <strong>Restore from Backup</strong> adds what is missing and deletes nothing.'],
    ['The reminders don’t arrive',
      'Check that notifications for Desk Hours are allowed in the Settings app → Notifications. The reminders are scheduled on your device, so they come even with the app closed.'],
    ['Can I suggest a feature or report a bug?',
      `Please do — write to ${c.email}. Every message is read.`],
  ];
  return {
    title: 'Support — Desk Hours',
    description: 'Help with Desk Hours: Pro and subscriptions, restoring a purchase, the app language, sync, backups, and how to reach the developer.',
    lastmod: '2026-11-25',
    faq,
    body: `
<section class="page-header">
  <div class="container">
    <h1>Support</h1>
    <p>Questions, bug reports and ideas are all welcome.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="container container--text">
    <div class="support-grid">
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">✉️</div>
        <h2>Email the developer</h2>
        <p>A question, a bug or an idea — write and you will get an answer, usually within one or two working days.</p>
        ${c.email}
      </div>
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">🔄</div>
        <h2>Restore Desk Hours Pro</h2>
        <p>New phone or reinstalled the app? Open <strong>Settings → Desk Hours Pro</strong> and tap <strong>Restore Purchases</strong>.</p>
      </div>
    </div>
    <h2 class="faq-title">Frequently asked questions</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
};
