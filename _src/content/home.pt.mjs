// Brazilian Portuguese home page. Same promises as home.en.mjs (read its notes
// first); the app's own words are in lib/l10n/app_pt.arb in the app repo.
// Addresses the reader as «você», like the app.

const faq = [
  ['O Desk Hours é grátis?',
    'Sim. O timer, as metas diárias, semanais e mensais, os lembretes, os widgets e os últimos 30 dias de histórico são grátis para sempre. O Desk Hours Pro adiciona todo o seu histórico, etiquetas, limites, o banco de horas, a hora de parar, a sincronização com o iCloud e mais.'],
  ['Como funciona o Pro?',
    'Escolha uma assinatura anual, que começa com um teste grátis, ou compre o Pro uma vez e fique com ele. As duas opções desbloqueiam o Pro no seu iPhone e no seu iPad. A assinatura pode ser cancelada quando quiser nas assinaturas da sua Conta Apple.'],
  ['O que acontece com meus dados se o Pro acabar?',
    'Nada é apagado. Os recursos Pro ficam pausados, e seu histórico, suas etiquetas e suas folgas voltam quando o Pro voltar.'],
  ['Preciso de uma conta?',
    'Não. Não há cadastro, análises nem anúncios. Suas horas ficam no seu dispositivo; com a sincronização com o iCloud, elas passam pelo seu próprio iCloud, e nós nunca as vemos.'],
  ['Funciona no Mac?',
    'Ainda não. O Desk Hours está hoje no iPhone e no iPad; uma versão para Mac, com o timer na barra de menus, está a caminho.'],
  ['Posso cobrar clientes com ele?',
    'Não é uma ferramenta de faturamento: não há valores por hora nem faturas. As etiquetas mostram quanto tempo cada projeto ou cliente levou, e a exportação para CSV dá cada sessão numa planilha.'],
];

export default c => ({
  appName: 'Desk Hours: Controle de horas',
  title: 'Desk Hours — o controle de horas que diz quando parar',
  description: 'Registre suas horas de trabalho no iPhone e iPad com uma meta diária e receba um aviso quando for hora de fechar o notebook. Sem conta, sem anúncios.',
  lastmod: '2026-12-18',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">App para iPhone e iPad</p>
      <h1 class="hero__title">O controle de horas <span class="accent">que diz quando parar</span></h1>
      <p class="hero__subtitle">
        Defina uma meta diária e inicie o timer. O Desk Hours marca o tempo enquanto você trabalha — um aviso meia hora
        antes da meta e outro quando você a atinge, mesmo com o app fechado. Nunca um lembrete para trabalhar mais.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Grátis · Sem conta · Sem anúncios</p>
    </div>
    <div class="hero__media">
      ${c.shot('running', 'Hoje no Desk Hours: o timer rodando e o anel se enchendo rumo à meta diária', 'shot--hero')}
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">Um anel, uma meta</h2>
      <p class="lead">
        O anel em Hoje se enche enquanto você trabalha. Pause para o almoço, pare quando terminar; uma sessão ainda rodando à
        meia-noite é dividida entre os dois dias, e um timer que você esqueceu de parar se corrige com um toque.
      </p>
      <p class="lead">
        Quando a meta é atingida, o Desk Hours avisa — e ajuda você a deixar o dia para trás
        com um plano curto para amanhã.
      </p>
    </div>
    <ul class="checks">
      <li>Metas diárias, semanais e mensais, contadas nos seus dias de trabalho</li>
      <li>Saldo da semana: trabalhou a mais num dia? O resto da semana fica mais leve</li>
      <li>Um lembrete de encerramento antes da meta ou da hora de parar</li>
      <li>O timer na Tela Bloqueada enquanto você trabalha</li>
    </ul>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Tudo para um dia de trabalho que termina</h2>
    <p class="section-subtitle">Um timer, uma meta e um aviso — e o que é preciso para o trabalho ficar no horário dele.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">⏱️</div>
        <h3>Um timer com meta</h3>
        <p>Inicie, pause, pare. O anel mostra o dia de hoje em relação à sua meta diária.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔔</div>
        <h3>Um aviso para parar</h3>
        <p>Um aviso meia hora antes da meta e outro quando você a atinge — agendados no seu dispositivo, então chegam mesmo com o app fechado.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌅</div>
        <h3>O fim do dia</h3>
        <p>Quando a meta é atingida: o que você fez hoje e algumas coisas para amanhã, anotadas para poderem esperar.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📅</div>
        <h3>Sessões</h3>
        <p>Cada período de trabalho por dia. Adicione o tempo que esqueceu de registrar, ajuste um início ou um fim, volte a qualquer dia.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📊</div>
        <h3>Estatísticas</h3>
        <p>Sua semana e seu mês em horas, dia a dia, em relação às metas que você definiu.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌙</div>
        <h3>Limites <span class="plan__tag">Pro</span></h3>
        <p>Com que frequência o trabalho invade suas noites e folgas, quanto duram seus dias e quando terminam.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌳</div>
        <h3>Banco de horas <span class="plan__tag">Pro</span></h3>
        <p>As horas extras se acumulam ao longo das semanas — transforme um dia inteiro delas em folga.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🏷️</div>
        <h3>Etiquetas <span class="plan__tag">Pro</span></h3>
        <p>Marque o trabalho por projeto ou cliente, até dois ao mesmo tempo, e veja para onde foram as horas da semana ou do mês. Dê horas por semana a uma etiqueta e o Desk Hours avisa quando elas forem atingidas.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛑</div>
        <h3>Hora de parar <span class="plan__tag">Pro</span></h3>
        <p>Um lembrete de quando o dia de trabalho deve terminar, sejam quantas forem as horas, e uma pergunta antes de trabalhar num dia de folga.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Widgets e Siri</h3>
        <p>Widgets para a Tela de Início e a Tela Bloqueada, o timer na Tela Bloqueada e na Dynamic Island, um botão na Central de Controle e a Siri.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Foco com pausas</h3>
        <p>Intervalos de foco com pausas curtas e longas, no estilo Pomodoro, direto no anel. As pausas contam como trabalho.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛡️</div>
        <h3>Menos distrações</h3>
        <p>Escolha apps que ficam fechados enquanto o timer roda: três grátis, quantos quiser com o Pro.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🖼️</div>
        <h3>Compartilhe seu dia</h3>
        <p>Uma imagem de hoje ou de qualquer dia anterior — horas, sessões, sequência —, com uma das suas fotos atrás, se quiser.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Privado</h3>
        <p>Sem conta, sem análises, sem anúncios. Suas horas ficam no seu dispositivo. Em português, inglês, alemão, espanhol, francês, russo e ucraniano.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">Veja como é</h2>
    <p class="section-subtitle">Telas calmas que mostram o dia, não um painel.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Capturas de tela">
    <div class="screenshots__track">
      ${c.shot('today', 'Hoje: o anel da meta diária e a semana até agora')}
      ${c.shot('running', 'O timer rodando, com etiquetas de dois projetos')}
      ${c.shot('sessions', 'Sessões: cada período de trabalho de um dia')}
      ${c.shot('stats', 'Estatísticas: as horas desta semana em relação à meta')}
      ${c.shot('tags', 'Estatísticas por etiqueta do mês')}
      ${c.shot('end-of-day', 'O fim do dia: meta atingida')}
      ${c.shot('plan', 'Um plano para amanhã, anotado')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Para quem é</h2>
      <p>Freelancers, quem trabalha em home office e qualquer pessoa cujo escritório é onde o notebook estiver — e que costuma continuar muito depois de o dia já devia ter acabado.</p>
    </div>
    <div class="panel">
      <h2>O que ele não é</h2>
      <p>Não é uma ferramenta de faturamento: sem valores por hora, sem faturas, sem clientes para cadastrar. Também não é um turbinador de produtividade — conta suas horas para você poder parar, não para espremer mais.</p>
      <p>Feito por um desenvolvedor independente.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Grátis, e Pro quando você quiser mais</h2>
    <p class="section-subtitle">A parte grátis é toda a rotina do dia, não uma demonstração.</p>
    <div class="plans">
      <div class="plan">
        <h3>Grátis</h3>
        <ul class="checks checks--small">
          <li>Timer, metas diárias, semanais e mensais</li>
          <li>O aviso para parar e o lembrete de encerramento</li>
          <li>O fim do dia e um plano para amanhã</li>
          <li>Os últimos 30 dias de sessões</li>
          <li>Widgets, Atividade ao Vivo, Central de Controle, Siri</li>
          <li>Intervalos de foco e bloqueio de 3 apps</li>
          <li>Backup e restauração</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Desk Hours Pro <span class="plan__tag">anual ou vitalício</span></h3>
        <ul class="checks checks--small">
          <li>Todo o seu histórico</li>
          <li>Etiquetas com horas por semana e o cartão de limites</li>
          <li>Banco de horas e folgas</li>
          <li>Hora de parar e “Manter as folgas livres”</li>
          <li>Sincronização com o iCloud e exportação para CSV</li>
          <li>Bloqueio de quantos apps, categorias e sites você quiser</li>
          <li>Uma assinatura anual com teste grátis, ou uma compra única</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="container container--text">
    <h2 class="section-title">Perguntas</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container cta-section__inner">
    <img src="${c.root}assets/img/icon-128.png" width="72" height="72" alt="" class="cta-section__icon">
    <h2>Feche o notebook na hora certa</h2>
    <p>Grátis. Sem conta.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
