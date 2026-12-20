// support.html is the Support URL for App Store Connect — keep the path.
// Menu names are the app's own (lib/l10n/app_pt.arb in the app repo).

export default c => {
  const faq = [
    [`Como cancelo ou mudo minha assinatura?`,
      `No Desk Hours, abra <strong>Ajustes → Desk Hours Pro → Gerenciar assinatura</strong>, ou vá às assinaturas da sua Conta Apple no app Ajustes. Cancele pelo menos 24 horas antes da data de renovação; se cancelar durante o teste grátis, você não é cobrado.`],
    [`Paguei o Pro, mas ele continua bloqueado`,
      `Abra <strong>Ajustes → Desk Hours Pro</strong> e toque em <strong>Restaurar compras</strong>, com a sessão iniciada na Conta Apple usada na compra. Se continuar bloqueado, escreva para ${c.email} com o número do pedido do seu recibo da Apple.`],
    [`Como mudo o idioma do app?`,
      `Vá em <strong>Ajustes → Idioma</strong> e escolha “Sistema” ou um de sete idiomas: English, Deutsch, Español, Français, Português, Русский ou Українська. O app muda na hora, e com ele os widgets e a Atividade ao Vivo.`],
    [`Esqueci de parar o timer`,
      `O Desk Hours percebe um timer que continuou rodando e pergunta em Hoje quando você terminou; nada depois disso conta. Qualquer sessão também pode ser editada em <strong>Sessões</strong>.`],
    [`Esqueci de iniciar o timer`,
      `Abra <strong>Sessões</strong>, toque em <strong>+</strong> e informe quando você começou e terminou.`],
    [`Como funciona a sincronização?`,
      `Com o Desk Hours Pro e a <strong>Sincronização com o iCloud</strong> ativada nos Ajustes, seu timer, metas, folgas, etiquetas e as sessões dos últimos 13 meses passam pelo seu próprio iCloud entre seu iPhone e seu iPad. Não há conta no app nem servidor nosso.`],
    [`Como levo meus dados para um novo dispositivo?`,
      `Em <strong>Ajustes → Seus dados</strong>, toque em <strong>Fazer backup</strong> para salvar tudo num arquivo. No novo dispositivo, <strong>Restaurar backup</strong> adiciona o que falta e não apaga nada.`],
    [`Os lembretes não chegam`,
      `Confira no app Ajustes → Notificações se as notificações do Desk Hours estão permitidas. Os lembretes são agendados no seu dispositivo, então chegam mesmo com o app fechado.`],
    [`Posso sugerir um recurso ou relatar um bug?`,
      `Por favor — escreva para ${c.email}. Toda mensagem é lida.`],
  ];
  return {
    title: 'Suporte — Desk Hours',
    description: 'Ajuda com o Desk Hours: Pro e assinaturas, restaurar uma compra, o idioma do app, a sincronização, os backups e como falar com o desenvolvedor.',
    lastmod: '2026-12-18',
    faq,
    body: `
<section class="page-header">
  <div class="container">
    <h1>Suporte</h1>
    <p>Perguntas, relatos de bugs e ideias são todos bem-vindos.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="container container--text">
    <div class="support-grid">
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">✉️</div>
        <h2>Escreva para o desenvolvedor</h2>
        <p>Uma pergunta, um bug ou uma ideia — escreva e você receberá uma resposta, geralmente em um ou dois dias úteis.</p>
        ${c.email}
      </div>
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">🔄</div>
        <h2>Restaurar o Desk Hours Pro</h2>
        <p>Celular novo ou reinstalou o app? Abra <strong>Ajustes → Desk Hours Pro</strong> e toque em <strong>Restaurar compras</strong>.</p>
      </div>
    </div>
    <h2 class="faq-title">Perguntas frequentes</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
};
