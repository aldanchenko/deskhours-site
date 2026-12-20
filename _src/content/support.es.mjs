// support.html is the Support URL for App Store Connect — keep the path.
// Menu names are the app's own (lib/l10n/app_es.arb in the app repo).

export default c => {
  const faq = [
    [`¿Cómo cancelo o cambio mi suscripción?`,
      `En Desk Hours abre <strong>Ajustes → Desk Hours Pro → Gestionar suscripción</strong>, o ve a las suscripciones de tu cuenta de Apple en la app Ajustes. Cancela al menos 24 horas antes de la fecha de renovación; si cancelas durante la prueba gratuita, no se te cobra nada.`],
    [`Pagué Pro, pero sigue bloqueado`,
      `Abre <strong>Ajustes → Desk Hours Pro</strong> y toca <strong>Restaurar compras</strong> con la sesión iniciada en la cuenta de Apple con la que lo compraste. Si sigue bloqueado, escribe a ${c.email} con el número de pedido de tu recibo de Apple.`],
    [`¿Cómo cambio el idioma de la app?`,
      `Ve a <strong>Ajustes → Idioma</strong> y elige «Sistema» o uno de siete idiomas: English, Deutsch, Español, Français, Português, Русский o Українська. La app cambia al instante, y con ella los widgets y la Actividad en vivo.`],
    [`Olvidé parar el temporizador`,
      `Desk Hours detecta un temporizador que siguió en marcha y te pregunta en Hoy cuándo terminaste; nada posterior cuenta. Cualquier sesión también se puede editar en <strong>Sesiones</strong>.`],
    [`Olvidé iniciar el temporizador`,
      `Abre <strong>Sesiones</strong>, toca <strong>+</strong> e indica cuándo empezaste y terminaste.`],
    [`¿Cómo funciona la sincronización?`,
      `Con Desk Hours Pro y la <strong>Sincronización con iCloud</strong> activada en Ajustes, tu temporizador, objetivos, días libres, etiquetas y las sesiones de los últimos 13 meses viajan por tu propio iCloud entre tu iPhone y tu iPad. No hay cuenta en la app ni servidor nuestro.`],
    [`¿Cómo paso mis datos a un dispositivo nuevo?`,
      `En <strong>Ajustes → Tus datos</strong>, toca <strong>Hacer copia de seguridad</strong> para guardarlo todo en un archivo. En el dispositivo nuevo, <strong>Restaurar copia de seguridad</strong> añade lo que falta y no borra nada.`],
    [`No me llegan los recordatorios`,
      `Comprueba en la app Ajustes → Notificaciones que las notificaciones de Desk Hours están permitidas. Los recordatorios se programan en tu dispositivo, así que llegan incluso con la app cerrada.`],
    [`¿Puedo sugerir una función o informar de un error?`,
      `Por favor: escribe a ${c.email}. Se lee cada mensaje.`],
  ];
  return {
    title: 'Soporte — Desk Hours',
    description: 'Ayuda con Desk Hours: Pro y suscripciones, restaurar una compra, el idioma de la app, la sincronización, las copias de seguridad y cómo escribir al desarrollador.',
    lastmod: '2026-12-18',
    faq,
    body: `
<section class="page-header">
  <div class="container">
    <h1>Soporte</h1>
    <p>Preguntas, errores e ideas: todo es bienvenido.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="container container--text">
    <div class="support-grid">
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">✉️</div>
        <h2>Escribe al desarrollador</h2>
        <p>Una pregunta, un error o una idea: escribe y recibirás respuesta, normalmente en uno o dos días laborables.</p>
        ${c.email}
      </div>
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">🔄</div>
        <h2>Restaurar Desk Hours Pro</h2>
        <p>¿Teléfono nuevo o reinstalaste la app? Abre <strong>Ajustes → Desk Hours Pro</strong> y toca <strong>Restaurar compras</strong>.</p>
      </div>
    </div>
    <h2 class="faq-title">Preguntas frecuentes</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
};
