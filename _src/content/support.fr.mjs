// support.html is the Support URL for App Store Connect — keep the path.
// Menu names are the app's own (lib/l10n/app_fr.arb in the app repo).

export default c => {
  const faq = [
    [`Comment résilier ou modifier mon abonnement ?`,
      `Dans Desk Hours, ouvrez <strong>Réglages → Desk Hours Pro → Gérer l’abonnement</strong>, ou allez dans les abonnements de votre compte Apple dans l’app Réglages. Résiliez au moins 24 heures avant la date de renouvellement ; si vous résiliez pendant l’essai gratuit, vous n’êtes pas facturé.`],
    [`J’ai payé Pro, mais il est toujours verrouillé`,
      `Ouvrez <strong>Réglages → Desk Hours Pro</strong> et touchez <strong>Restaurer les achats</strong>, connecté avec le compte Apple utilisé pour l’achat. S’il reste verrouillé, écrivez à ${c.email} avec le numéro de commande de votre reçu Apple.`],
    [`Comment changer la langue de l’app ?`,
      `Allez dans <strong>Réglages → Langue</strong> et choisissez « Système » ou l’une des sept langues : English, Deutsch, Español, Français, Português, Русский ou Українська. L’app change aussitôt, et ses widgets et son activité en direct aussi.`],
    [`J’ai oublié d’arrêter le minuteur`,
      `Desk Hours remarque un minuteur resté en marche et vous demande dans Aujourd’hui quand vous avez fini ; rien après ne compte. Toute session peut aussi être modifiée dans <strong>Sessions</strong>.`],
    [`J’ai oublié de lancer le minuteur`,
      `Ouvrez <strong>Sessions</strong>, touchez <strong>+</strong> et indiquez quand vous avez commencé et fini.`],
    [`Comment fonctionne la synchronisation ?`,
      `Avec Desk Hours Pro et la <strong>Synchronisation iCloud</strong> activée dans les Réglages, votre minuteur, vos objectifs, vos jours de repos, vos étiquettes et les sessions des 13 derniers mois passent par votre propre iCloud entre votre iPhone et votre iPad. Il n’y a pas de compte dans l’app ni de serveur à nous.`],
    [`Comment transférer mes données vers un nouvel appareil ?`,
      `Dans <strong>Réglages → Vos données</strong>, touchez <strong>Sauvegarder</strong> pour tout enregistrer dans un fichier. Sur le nouvel appareil, <strong>Restaurer une sauvegarde</strong> ajoute ce qui manque et ne supprime rien.`],
    [`Les rappels n’arrivent pas`,
      `Vérifiez dans l’app Réglages → Notifications que les notifications de Desk Hours sont autorisées. Les rappels sont programmés sur votre appareil, ils arrivent donc même app fermée.`],
    [`Puis-je proposer une fonction ou signaler un bug ?`,
      `Avec plaisir : écrivez à ${c.email}. Chaque message est lu.`],
  ];
  return {
    title: 'Assistance — Desk Hours',
    description: 'Aide pour Desk Hours : Pro et abonnements, restaurer un achat, la langue de l’app, la synchronisation, les sauvegardes et comment joindre le développeur.',
    lastmod: '2026-12-18',
    faq,
    body: `
<section class="page-header">
  <div class="container">
    <h1>Assistance</h1>
    <p>Questions, bugs et idées sont tous les bienvenus.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="container container--text">
    <div class="support-grid">
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">✉️</div>
        <h2>Écrire au développeur</h2>
        <p>Une question, un bug ou une idée : écrivez et vous aurez une réponse, en général sous un ou deux jours ouvrés.</p>
        ${c.email}
      </div>
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">🔄</div>
        <h2>Restaurer Desk Hours Pro</h2>
        <p>Nouveau téléphone ou app réinstallée ? Ouvrez <strong>Réglages → Desk Hours Pro</strong> et touchez <strong>Restaurer les achats</strong>.</p>
      </div>
    </div>
    <h2 class="faq-title">Questions fréquentes</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
};
