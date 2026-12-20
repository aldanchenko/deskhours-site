// French home page. Same promises as home.en.mjs (read its notes first); the
// app's own words are in lib/l10n/app_fr.arb in the app repo. Addresses the
// reader as «vous», like the app; no-break spaces before : ; ? ! and inside « ».

const faq = [
  ['Desk Hours est-il gratuit ?',
    'Oui. Le minuteur, les objectifs du jour, de la semaine et du mois, les rappels, les widgets et les 30 derniers jours d’historique sont gratuits pour de bon. Desk Hours Pro ajoute tout votre historique, les étiquettes, les limites, la réserve d’heures sup., l’heure d’arrêt, la synchronisation iCloud et plus encore.'],
  ['Comment fonctionne Pro ?',
    'Choisissez un abonnement annuel, qui commence par un essai gratuit, ou achetez Pro une fois pour toutes. Les deux débloquent Pro sur votre iPhone et votre iPad. Un abonnement se résilie à tout moment dans les abonnements de votre compte Apple.'],
  ['Que deviennent mes données si Pro prend fin ?',
    'Rien n’est supprimé. Les fonctions Pro sont mises en pause, et votre historique, vos étiquettes et vos jours de repos sont de nouveau là quand Pro revient.'],
  ['Faut-il un compte ?',
    'Non. Pas d’inscription, pas d’analyse, pas de publicité. Vos heures restent sur votre appareil ; avec la synchronisation iCloud, elles passent par votre propre iCloud, et nous ne les voyons jamais.'],
  ['Est-ce que ça fonctionne sur Mac ?',
    'Pas encore. Desk Hours est disponible aujourd’hui sur iPhone et iPad ; une version Mac, avec le minuteur dans la barre des menus, est en préparation.'],
  ['Puis-je facturer mes clients avec ?',
    'Ce n’est pas un outil de facturation : il n’y a ni tarifs ni factures. Les étiquettes montrent combien de temps chaque projet ou client a pris, et l’export CSV vous donne chaque session dans un tableur.'],
];

export default c => ({
  appName: 'Desk Hours: Suivi des heures',
  title: 'Desk Hours — le suivi des heures qui vous dit d’arrêter',
  description: 'Suivez vos heures de travail sur iPhone et iPad avec un objectif quotidien, et recevez un signal quand il est temps de fermer l’ordinateur. Sans compte.',
  lastmod: '2026-12-18',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">App pour iPhone et iPad</p>
      <h1 class="hero__title">Le suivi des heures <span class="accent">qui vous dit d’arrêter</span></h1>
      <p class="hero__subtitle">
        Fixez un objectif quotidien et lancez le minuteur. Desk Hours compte le temps pendant que vous travaillez : un signal une demi-heure
        avant votre objectif et un autre quand vous l’atteignez, même app fermée. Jamais de rappel pour travailler plus.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Gratuit · Sans compte · Sans publicité</p>
    </div>
    <div class="hero__media">
      ${c.shot('running', 'Aujourd’hui dans Desk Hours : le minuteur tourne et l’anneau se remplit vers l’objectif du jour', 'shot--hero')}
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">Un anneau, un objectif</h2>
      <p class="lead">
        L’anneau d’Aujourd’hui se remplit pendant que vous travaillez. Pause déjeuner, arrêt quand vous avez fini ; une session encore
        en cours à minuit est répartie entre les deux jours, et un minuteur oublié se corrige d’un geste.
      </p>
      <p class="lead">
        Quand l’objectif est atteint, Desk Hours vous le dit, et vous aide à laisser la journée derrière vous
        avec un court programme pour demain.
      </p>
    </div>
    <ul class="checks">
      <li>Objectifs du jour, de la semaine et du mois, comptés sur vos jours de travail</li>
      <li>Bilan de la semaine : vous avez travaillé plus un jour ? Le reste de la semaine s’allège</li>
      <li>Un rappel de fin de journée avant l’objectif ou l’heure d’arrêt</li>
      <li>Le minuteur sur l’écran verrouillé pendant que vous travaillez</li>
    </ul>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Tout pour une journée de travail qui a une fin</h2>
    <p class="section-subtitle">Un minuteur, un objectif et un signal, et ce qu’il faut pour que le travail reste dans ses heures.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">⏱️</div>
        <h3>Un minuteur avec un objectif</h3>
        <p>Démarrer, mettre en pause, arrêter. L’anneau montre la journée face à votre objectif quotidien.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔔</div>
        <h3>Un signal pour arrêter</h3>
        <p>Un signal une demi-heure avant votre objectif et un autre quand vous l’atteignez, programmés sur votre appareil, donc même app fermée.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌅</div>
        <h3>La fin de journée</h3>
        <p>Une fois l’objectif atteint : ce que vous avez fait aujourd’hui, et quelques tâches pour demain, notées pour qu’elles puissent attendre.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📅</div>
        <h3>Sessions</h3>
        <p>Chaque période de travail, jour par jour. Ajoutez le temps oublié, corrigez un début ou une fin, revenez sur n’importe quel jour.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📊</div>
        <h3>Statistiques</h3>
        <p>Votre semaine et votre mois en heures, jour par jour, face aux objectifs que vous vous êtes fixés.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌙</div>
        <h3>Limites <span class="plan__tag">Pro</span></h3>
        <p>À quelle fréquence le travail déborde sur vos soirées et jours de repos, combien durent vos journées et quand elles finissent.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌳</div>
        <h3>Réserve d’heures sup. <span class="plan__tag">Pro</span></h3>
        <p>Les heures sup. s’accumulent de semaine en semaine : transformez-en une journée complète en jour de repos.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🏷️</div>
        <h3>Étiquettes <span class="plan__tag">Pro</span></h3>
        <p>Étiquetez le travail par projet ou client, même deux à la fois, et voyez où sont passées les heures de la semaine ou du mois. Donnez à une étiquette des heures par semaine, et Desk Hours vous prévient quand elles sont atteintes.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛑</div>
        <h3>Heure d’arrêt <span class="plan__tag">Pro</span></h3>
        <p>Un rappel quand la journée de travail doit finir, quelles que soient les heures, et une confirmation avant de travailler un jour de repos.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Widgets et Siri</h3>
        <p>Widgets pour l’écran d’accueil et l’écran verrouillé, le minuteur sur l’écran verrouillé et dans la Dynamic Island, un bouton dans le centre de contrôle, et Siri.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Concentration avec pauses</h3>
        <p>Intervalles de concentration avec courtes et longues pauses, façon Pomodoro, directement sur l’anneau. Les pauses comptent comme du travail.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛡️</div>
        <h3>Moins de distractions</h3>
        <p>Choisissez des apps qui restent fermées tant que le minuteur tourne : trois gratuitement, autant que vous voulez avec Pro.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🖼️</div>
        <h3>Partagez votre journée</h3>
        <p>Une image d’aujourd’hui ou de n’importe quel jour passé (heures, sessions, série), avec l’une de vos photos derrière si vous le souhaitez.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Confidentialité</h3>
        <p>Ni compte, ni analyse, ni publicité. Vos heures restent sur votre appareil. En français, anglais, allemand, espagnol, portugais, russe et ukrainien.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">En images</h2>
    <p class="section-subtitle">Des écrans calmes qui montrent la journée, pas un tableau de bord.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Captures d’écran">
    <div class="screenshots__track">
      ${c.shot('today', 'Aujourd’hui : l’anneau de l’objectif du jour et la semaine jusqu’ici')}
      ${c.shot('running', 'Le minuteur qui tourne, avec les étiquettes de deux projets')}
      ${c.shot('sessions', 'Sessions : chaque période de travail d’une journée')}
      ${c.shot('stats', 'Statistiques : les heures de la semaine face à l’objectif')}
      ${c.shot('tags', 'Statistiques par étiquette sur le mois')}
      ${c.shot('end-of-day', 'La fin de journée : objectif atteint')}
      ${c.shot('plan', 'Un programme pour demain, noté')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Pour qui</h2>
      <p>Les indépendants, les télétravailleurs et tous ceux dont le bureau est là où se trouve l’ordinateur, et qui continuent souvent bien après la fin prévue de la journée.</p>
    </div>
    <div class="panel">
      <h2>Ce que ce n’est pas</h2>
      <p>Pas un outil de facturation : ni tarifs, ni factures, ni clients à configurer. Pas non plus un accélérateur de productivité : il compte vos heures pour que vous puissiez arrêter, pas pour en tirer davantage.</p>
      <p>Conçu par un développeur indépendant.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Gratuit, et Pro quand vous voulez plus</h2>
    <p class="section-subtitle">La partie gratuite, c’est toute la routine quotidienne, pas une démo.</p>
    <div class="plans">
      <div class="plan">
        <h3>Gratuit</h3>
        <ul class="checks checks--small">
          <li>Minuteur, objectifs du jour, de la semaine et du mois</li>
          <li>Le signal pour arrêter et le rappel de fin de journée</li>
          <li>La fin de journée et un programme pour demain</li>
          <li>Les sessions des 30 derniers jours</li>
          <li>Widgets, activité en direct, centre de contrôle, Siri</li>
          <li>Intervalles de concentration et blocage de 3 apps</li>
          <li>Sauvegarde et restauration</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Desk Hours Pro <span class="plan__tag">annuel ou à vie</span></h3>
        <ul class="checks checks--small">
          <li>Tout votre historique</li>
          <li>Étiquettes avec heures par semaine et la carte des limites</li>
          <li>Réserve d’heures sup. et jours de repos</li>
          <li>Heure d’arrêt et « Garder les jours de repos libres »</li>
          <li>Synchronisation iCloud et export CSV</li>
          <li>Bloquer autant d’apps, de catégories et de sites web que vous voulez</li>
          <li>Un abonnement annuel avec essai gratuit, ou un achat unique</li>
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
    <h2>Fermez l’ordinateur à l’heure</h2>
    <p>Gratuit. Sans compte.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
