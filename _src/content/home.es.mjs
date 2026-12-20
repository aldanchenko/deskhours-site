// Spanish home page. Same promises as home.en.mjs (read its notes first); the
// app's own words are in lib/l10n/app_es.arb in the app repo. Addresses the
// reader as «tú», like the app.

const faq = [
  ['¿Desk Hours es gratis?',
    'Sí. El temporizador, los objetivos diarios, semanales y mensuales, los recordatorios, los widgets y los últimos 30 días de historial son gratis para siempre. Desk Hours Pro añade todo tu historial, etiquetas, límites, la bolsa de horas extra, la hora de parar, la sincronización con iCloud y más.'],
  ['¿Cómo funciona Pro?',
    'Elige una suscripción anual, que empieza con una prueba gratuita, o compra Pro una vez y quédatelo. Cualquiera de las dos desbloquea Pro en tu iPhone y tu iPad. Una suscripción se puede cancelar cuando quieras en las suscripciones de tu cuenta de Apple.'],
  ['¿Qué pasa con mis datos si Pro termina?',
    'No se borra nada. Las funciones Pro se pausan, y tu historial, tus etiquetas y tus días libres vuelven a estar ahí cuando recuperas Pro.'],
  ['¿Necesito una cuenta?',
    'No. No hay registro, ni analíticas, ni anuncios. Tus horas se quedan en tu dispositivo; con la sincronización con iCloud viajan por tu propio iCloud, y nosotros nunca las vemos.'],
  ['¿Funciona en el Mac?',
    'Todavía no. Desk Hours está hoy en iPhone y iPad; una versión para Mac, con el temporizador en la barra de menús, está en camino.'],
  ['¿Puedo facturar a clientes con ella?',
    'No es una herramienta de facturación: no hay tarifas ni facturas. Las etiquetas muestran cuánto tiempo se llevó cada proyecto o cliente, y la exportación a CSV te da cada sesión en una hoja de cálculo.'],
];

export default c => ({
  appName: 'Desk Hours: Control horario',
  title: 'Desk Hours — el control de horas que te dice cuándo parar',
  description: 'Registra tus horas de trabajo en iPhone y iPad con un objetivo diario y recibe un aviso cuando toca cerrar el portátil. Sin cuenta ni anuncios.',
  lastmod: '2026-12-18',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">App para iPhone y iPad</p>
      <h1 class="hero__title">El control de horas <span class="accent">que te dice cuándo parar</span></h1>
      <p class="hero__subtitle">
        Fija un objetivo diario e inicia el temporizador. Desk Hours mide el tiempo mientras trabajas: un aviso media hora
        antes de tu objetivo y otro al cumplirlo, incluso con la app cerrada. Nunca un recordatorio para trabajar más.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Gratis · Sin cuenta · Sin anuncios</p>
    </div>
    <div class="hero__media">
      ${c.shot('running', 'Hoy en Desk Hours: el temporizador en marcha y el anillo llenándose hacia el objetivo diario', 'shot--hero')}
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">Un anillo, un objetivo</h2>
      <p class="lead">
        El anillo de Hoy se llena mientras trabajas. Pausa para comer, para cuando termines; una sesión que sigue en marcha a
        medianoche se reparte entre los dos días, y un temporizador que olvidaste parar se corrige con un toque.
      </p>
      <p class="lead">
        Cuando cumples el objetivo, Desk Hours te lo dice y te ayuda a dejar atrás el día
        con un breve plan para mañana.
      </p>
    </div>
    <ul class="checks">
      <li>Objetivos diarios, semanales y mensuales, contados en tus días laborables</li>
      <li>Balance semanal: ¿trabajaste de más un día? El resto de la semana se aligera</li>
      <li>Un recordatorio para ir cerrando antes del objetivo o de la hora de parar</li>
      <li>El temporizador en la pantalla bloqueada mientras trabajas</li>
    </ul>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Todo para una jornada que termina</h2>
    <p class="section-subtitle">Un temporizador, un objetivo y un aviso, y lo necesario para que el trabajo se quede en su horario.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">⏱️</div>
        <h3>Un temporizador con objetivo</h3>
        <p>Inicia, pausa, para. El anillo muestra el día de hoy frente a tu objetivo diario.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔔</div>
        <h3>Un aviso para parar</h3>
        <p>Un aviso media hora antes de tu objetivo y otro al cumplirlo, programados en tu dispositivo, así que llegan incluso con la app cerrada.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌅</div>
        <h3>El cierre del día</h3>
        <p>Al cumplir el objetivo: lo que hiciste hoy y un par de cosas para mañana, apuntadas para que puedan esperar.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📅</div>
        <h3>Sesiones</h3>
        <p>Cada tramo de trabajo por día. Añade tiempo que olvidaste registrar, corrige un inicio o un final, vuelve a cualquier día.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📊</div>
        <h3>Estadísticas</h3>
        <p>Tu semana y tu mes en horas, día a día, frente a los objetivos que te pusiste.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌙</div>
        <h3>Límites <span class="plan__tag">Pro</span></h3>
        <p>Con qué frecuencia el trabajo se cuela en tus noches y días libres, cuánto duran tus jornadas y cuándo terminan.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌳</div>
        <h3>Bolsa de horas extra <span class="plan__tag">Pro</span></h3>
        <p>Las horas extra se acumulan semana a semana: convierte un día completo de ellas en un día libre.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🏷️</div>
        <h3>Etiquetas <span class="plan__tag">Pro</span></h3>
        <p>Etiqueta el trabajo por proyecto o cliente, incluso dos a la vez, y mira adónde fueron las horas de la semana o del mes. Dale a una etiqueta horas a la semana y Desk Hours te avisará cuando las cumplas.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛑</div>
        <h3>Hora de parar <span class="plan__tag">Pro</span></h3>
        <p>Un recordatorio de cuándo debería acabar la jornada, sean las horas que sean, y una pregunta antes de trabajar en un día libre.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Widgets y Siri</h3>
        <p>Widgets para la pantalla de inicio y la pantalla bloqueada, el temporizador en la pantalla bloqueada y en la Dynamic Island, un botón en el centro de control y Siri.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Enfoque con pausas</h3>
        <p>Intervalos de enfoque con pausas cortas y largas, al estilo Pomodoro, en el propio anillo. Las pausas cuentan como trabajo.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛡️</div>
        <h3>Menos distracciones</h3>
        <p>Elige apps que se quedan cerradas mientras el temporizador está en marcha: tres gratis, todas las que quieras con Pro.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🖼️</div>
        <h3>Comparte tu día</h3>
        <p>Una imagen de hoy o de cualquier día anterior (horas, sesiones, racha), con una de tus fotos detrás si quieres.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Privado</h3>
        <p>Sin cuenta, sin analíticas, sin anuncios. Tus horas se quedan en tu dispositivo. En español, inglés, alemán, francés, portugués, ruso y ucraniano.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">Así se ve</h2>
    <p class="section-subtitle">Pantallas tranquilas que muestran el día, no un panel de control.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Capturas de pantalla">
    <div class="screenshots__track">
      ${c.shot('today', 'Hoy: el anillo del objetivo diario y la semana hasta ahora')}
      ${c.shot('running', 'El temporizador en marcha, con etiquetas de dos proyectos')}
      ${c.shot('sessions', 'Sesiones: cada tramo de trabajo de un día')}
      ${c.shot('stats', 'Estadísticas: las horas de esta semana frente al objetivo')}
      ${c.shot('tags', 'Estadísticas por etiqueta del mes')}
      ${c.shot('end-of-day', 'El cierre del día: objetivo cumplido')}
      ${c.shot('plan', 'Un plan para mañana, apuntado')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Para quién es</h2>
      <p>Para autónomos, para quien teletrabaja y para cualquiera cuya oficina está donde esté el portátil, y que suele seguir mucho después de que la jornada debería haber terminado.</p>
    </div>
    <div class="panel">
      <h2>Lo que no es</h2>
      <p>No es una herramienta de facturación: ni tarifas, ni facturas, ni clientes que configurar. Tampoco es un potenciador de productividad: cuenta tus horas para que puedas parar, no para exprimir más.</p>
      <p>Hecha por un desarrollador independiente.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Gratis, y Pro cuando quieras más</h2>
    <p class="section-subtitle">La parte gratuita es toda la rutina diaria, no una demo.</p>
    <div class="plans">
      <div class="plan">
        <h3>Gratis</h3>
        <ul class="checks checks--small">
          <li>Temporizador, objetivos diarios, semanales y mensuales</li>
          <li>El aviso para parar y el recordatorio para ir cerrando</li>
          <li>El cierre del día y un plan para mañana</li>
          <li>Los últimos 30 días de sesiones</li>
          <li>Widgets, Actividad en vivo, centro de control, Siri</li>
          <li>Intervalos de enfoque y bloqueo de 3 apps</li>
          <li>Copia de seguridad y restauración</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Desk Hours Pro <span class="plan__tag">anual o de una vez</span></h3>
        <ul class="checks checks--small">
          <li>Todo tu historial</li>
          <li>Etiquetas con horas a la semana y la tarjeta de límites</li>
          <li>Bolsa de horas extra y días libres</li>
          <li>Hora de parar y «Mantener libres los días libres»</li>
          <li>Sincronización con iCloud y exportación a CSV</li>
          <li>Bloqueo de todas las apps, categorías y sitios web que quieras</li>
          <li>Una suscripción anual con prueba gratuita, o una compra única</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="container container--text">
    <h2 class="section-title">Preguntas</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container cta-section__inner">
    <img src="${c.root}assets/img/icon-128.png" width="72" height="72" alt="" class="cta-section__icon">
    <h2>Cierra el portátil a tiempo</h2>
    <p>Gratis. Sin cuenta.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
