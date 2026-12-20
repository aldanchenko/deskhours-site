// What the app does, in its own words (lib/l10n/app_en.arb in the app repo).
// Keep true:
// - The Mac app isn't in the App Store yet (IND-189 in the app's Linear): the
//   site says iPhone and iPad. Bring the Mac back once it ships.
// - Free for good: the timer, goals and reminders, the last 30 days, backups,
//   widgets, Live Activity, Siri and Control Center ("proAlwaysFree" and
//   DeskHours.md item 28).
// - Pro: whole history, tags, boundaries, overtime bank, stop time, iCloud
//   Sync, auto-pause and "Ask to start" on the Mac, CSV.
// - iCloud Sync is iPhone/iPad only for now: the Mac doesn't sync yet. Change
//   the sync lines here and on the support page once it does.
// - No prices on the site: they differ by country and live in App Store
//   Connect.

const faq = [
  ['Is Desk Hours free?',
    'Yes. The timer, daily, weekly and monthly goals, the reminders, widgets and the last 30 days of history are free for good. Desk Hours Pro adds your whole history, tags, boundaries, the overtime bank, the stop time, iCloud Sync and more.'],
  ['How does Pro work?',
    'Pick a yearly subscription, which starts with a free trial, or buy Pro once and keep it. Either one unlocks Pro on your iPhone and iPad. A subscription can be cancelled any time in your Apple Account’s subscriptions.'],
  ['What happens to my data if Pro ends?',
    'Nothing is deleted. Pro features pause, and your history, tags and days off are all there again when Pro is back.'],
  ['Do I need an account?',
    'No. There is no sign-up, no analytics and no ads. Your hours stay on your device; with iCloud Sync they travel through your own iCloud, and we never see them.'],
  ['Does it work on the Mac?',
    'Not yet. Desk Hours is on iPhone and iPad today; a Mac version, with the timer in the menu bar, is on the way.'],
  ['Can I bill clients with it?',
    'It isn’t a billing tool: there are no rates or invoices. Tags show how much time each project or client took, and CSV export gives you every session in a spreadsheet.'],
];

export default c => ({
  appName: 'Desk Hours: Work Hours Tracker',
  title: 'Desk Hours — the work-hours tracker that tells you to stop',
  description: 'Track your work hours on iPhone and iPad against a daily goal, and get a nudge when it’s time to close the laptop. No account, no ads.',
  lastmod: '2026-11-25',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">iPhone &amp; iPad app</p>
      <h1 class="hero__title">The work-hours tracker <span class="accent">that tells you to stop</span></h1>
      <p class="hero__subtitle">
        Set a daily goal and start the timer. Desk Hours keeps time while you work — a heads-up half an hour
        before your goal and a nudge when you reach it, even with the app closed. Never a reminder to work more.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Free to use · No account · No ads</p>
    </div>
    <div class="hero__media">
      ${c.shot('running', 'Today in Desk Hours: the timer running and the ring filling towards the daily goal', 'shot--hero')}
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">One ring, one goal</h2>
      <p class="lead">
        The ring on Today fills as you work. Pause for lunch, stop when you are done; a session still running at
        midnight is split between the two days, and a timer you forgot to stop is fixed in a tap.
      </p>
      <p class="lead">
        When the goal is reached, Desk Hours says so — and helps you leave the day behind
        with a short plan for tomorrow.
      </p>
    </div>
    <ul class="checks">
      <li>Daily, weekly and monthly goals, counted on your work days</li>
      <li>Week balance: worked extra one day? The rest of the week gets lighter</li>
      <li>A wrap-up reminder before the goal or the stop time</li>
      <li>The running timer on the Lock Screen while you work</li>
    </ul>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Everything for a workday with an end</h2>
    <p class="section-subtitle">A timer, a goal and a nudge — and what it takes to keep work in its hours.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">⏱️</div>
        <h3>A timer with a goal</h3>
        <p>Start, pause, stop. The ring shows today against your daily goal.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔔</div>
        <h3>A nudge to stop</h3>
        <p>A heads-up half an hour before your goal and a nudge when you reach it — scheduled on your device, so they come even with the app closed.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌅</div>
        <h3>The end of the day</h3>
        <p>When the goal is met: what you did today, and a few things for tomorrow, written down so they can wait.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📅</div>
        <h3>Sessions</h3>
        <p>Every stretch of work by day. Add time you forgot to track, fix a start or an end, look back at any day.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📊</div>
        <h3>Stats</h3>
        <p>Your week and month in hours, day by day, against the goals you set.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌙</div>
        <h3>Boundaries <span class="plan__tag">Pro</span></h3>
        <p>How often work spills into evenings and days off, how long your days run and when they end.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌳</div>
        <h3>Overtime bank <span class="plan__tag">Pro</span></h3>
        <p>Overtime adds up across weeks — turn a full day of it into a day off.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🏷️</div>
        <h3>Tags <span class="plan__tag">Pro</span></h3>
        <p>Tag work by project or client, even two at once, and see where the hours went this week or month. Give a tag hours a week, and Desk Hours tells you when they’re in.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛑</div>
        <h3>Stop time <span class="plan__tag">Pro</span></h3>
        <p>A reminder when the workday should end, whatever the hours, and a check before you work on a day off.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Widgets and Siri</h3>
        <p>Home and Lock Screen widgets, the running timer on the Lock Screen and in the Dynamic Island, a Control Center button, and Siri.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Focus with breaks</h3>
        <p>Focus intervals with short and long breaks, Pomodoro style, right on the ring. Breaks count as work.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛡️</div>
        <h3>Fewer distractions</h3>
        <p>Pick apps that stay closed while the timer runs: three for free, any number with Pro.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🖼️</div>
        <h3>Share your day</h3>
        <p>A picture of today or any day before — hours, sessions, streak — with one of your photos behind it if you like.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Private</h3>
        <p>No account, no analytics, no ads. Your hours stay on your device. In English, German, Spanish, French, Portuguese, Russian and Ukrainian.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">See it in action</h2>
    <p class="section-subtitle">Calm screens that show the day, not a dashboard.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Screenshots">
    <div class="screenshots__track">
      ${c.shot('today', 'Today: the daily goal ring and the week so far')}
      ${c.shot('running', 'The timer running, with tags for two projects')}
      ${c.shot('sessions', 'Sessions: each stretch of work in a day')}
      ${c.shot('stats', 'Stats: hours this week against the goal')}
      ${c.shot('tags', 'Stats by tag for the month')}
      ${c.shot('end-of-day', 'The end of the day: goal reached')}
      ${c.shot('plan', 'A plan for tomorrow, written down')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Who it’s for</h2>
      <p>Freelancers, remote workers and anyone whose office is wherever the laptop is — and who tends to keep going long after the day should have ended.</p>
    </div>
    <div class="panel">
      <h2>What it isn’t</h2>
      <p>Not a billing tool: no rates, no invoices, no clients to set up. Not a productivity booster either — it counts your hours so you can stop, not to squeeze out more.</p>
      <p>Built by one independent developer.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Free to use, Pro when you want more</h2>
    <p class="section-subtitle">The free part is the whole daily routine, not a demo.</p>
    <div class="plans">
      <div class="plan">
        <h3>Free</h3>
        <ul class="checks checks--small">
          <li>Timer, daily, weekly and monthly goals</li>
          <li>The nudge to stop and the wrap-up reminder</li>
          <li>The end of the day and a plan for tomorrow</li>
          <li>The last 30 days of sessions</li>
          <li>Widgets, Live Activity, Control Center, Siri</li>
          <li>Focus intervals and blocking 3 apps</li>
          <li>Backup and restore</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Desk Hours Pro <span class="plan__tag">yearly or once</span></h3>
        <ul class="checks checks--small">
          <li>Your whole history</li>
          <li>Tags and the boundaries card</li>
          <li>Overtime bank and days off</li>
          <li>Stop time and “Keep days off free”</li>
          <li>iCloud Sync and CSV export</li>
          <li>Block any number of apps, categories and websites</li>
          <li>A yearly subscription with a free trial, or a one-time purchase</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="container container--text">
    <h2 class="section-title">Questions</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container cta-section__inner">
    <img src="${c.root}assets/img/icon-128.png" width="72" height="72" alt="" class="cta-section__icon">
    <h2>Close the laptop on time</h2>
    <p>Free to use. No account needed.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
