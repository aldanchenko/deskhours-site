// Ukrainian home page: the same facts as home.en.mjs (see the notes there),
// in the app's own words (lib/l10n/app_uk.arb). The app addresses the user
// as «ви».

const faq = [
  ['Desk Hours безкоштовний?',
    'Так. Таймер, цілі на день, тиждень і місяць, нагадування, віджети й історія за останні 30 днів безкоштовні назавжди. Desk Hours Pro додає всю історію, теги, межі, скарбничку понаднормових, час закінчення, синхронізацію iCloud та інше.'],
  ['Як працює Pro?',
    'Оберіть річну підписку — вона починається з безкоштовного пробного періоду — або купіть Pro один раз назавжди. Будь-який варіант відкриває Pro і на iPhone, і на iPad. Підписку можна скасувати будь-коли в підписках вашого Apple Account.'],
  ['Що буде з даними, якщо Pro закінчиться?',
    'Нічого не видалиться. Функції Pro стануть на паузу, а історія, теги й вихідні повернуться, щойно Pro знову буде у вас.'],
  ['Чи потрібен акаунт?',
    'Ні. Ні реєстрації, ні аналітики, ні реклами. Ваші години зберігаються на пристрої, а із синхронізацією iCloud — у вашому власному iCloud; ми їх не бачимо.'],
  ['Чи працює на Mac?',
    'Поки що ні. Зараз Desk Hours є для iPhone та iPad; версія для Mac із таймером у рядку меню готується.'],
  ['Чи можна виставляти за ним рахунки клієнтам?',
    'Це не інструмент для рахунків: ставок та інвойсів немає. Теги показують, скільки часу пішло на кожен проєкт чи клієнта, а експорт у CSV дає всі сесії в таблиці.'],
];

export default c => ({
  appName: 'Desk Hours: облік робочого часу',
  title: 'Desk Hours — облік робочих годин, який нагадає зупинитися',
  description: 'Облік робочого часу на iPhone і iPad із ціллю на день і нагадуванням, коли час закривати ноутбук. Без акаунта й реклами.',
  lastmod: '2026-11-25',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">Застосунок для iPhone і iPad</p>
      <h1 class="hero__title">Трекер робочого часу, <span class="accent">який нагадає зупинитися</span></h1>
      <p class="hero__subtitle">
        Задайте ціль на день і запустіть таймер. Desk Hours рахує час, поки ви працюєте: попередить за пів години
        до цілі й нагадає, коли її досягнуто, навіть якщо застосунок закрито. І ніколи не покличе працювати більше.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Безкоштовно · Без акаунта · Без реклами</p>
    </div>
    <div class="hero__media">
      ${c.shot('running', 'Екран «Сьогодні» в Desk Hours: таймер іде, кільце заповнюється до цілі на день', 'shot--hero')}
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">Одне кільце, одна ціль</h2>
      <p class="lead">
        Кільце на екрані «Сьогодні» заповнюється, поки ви працюєте. Пауза на обід, стоп, коли закінчили; сесія,
        що триває через північ, ділиться між двома днями, а забутий таймер виправляється одним дотиком.
      </p>
      <p class="lead">
        Коли ціль досягнуто, Desk Hours скаже про це й допоможе завершити день — коротким планом на завтра.
      </p>
    </div>
    <ul class="checks">
      <li>Цілі на день, тиждень і місяць — за вашими робочими днями</li>
      <li>Баланс тижня: перепрацювали одного дня — решта тижня стане легшою</li>
      <li>Нагадування про завершення перед ціллю або часом закінчення</li>
      <li>Таймер на екрані блокування, поки ви працюєте</li>
    </ul>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Усе для робочого дня, який має кінець</h2>
    <p class="section-subtitle">Таймер, ціль і нагадування — і все, що допомагає роботі залишатися у своїх годинах.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">⏱️</div>
        <h3>Таймер із ціллю</h3>
        <p>Старт, пауза, стоп. Кільце показує сьогоднішній день проти цілі.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔔</div>
        <h3>Нагадування зупинитися</h3>
        <p>Попередження за пів години до цілі й нагадування, коли її досягнуто. Їх планує сам пристрій, тож вони приходять і при закритому застосунку.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌅</div>
        <h3>Кінець дня</h3>
        <p>Коли ціль виконано: що ви зробили сьогодні й кілька справ на завтра — записаних, щоб вони могли зачекати.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📅</div>
        <h3>Сесії</h3>
        <p>Кожен відрізок роботи за днями. Додайте забутий час, виправте початок чи кінець, загляньте в будь-який день.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📊</div>
        <h3>Статистика</h3>
        <p>Тиждень і місяць у годинах, за днями, проти ваших цілей.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌙</div>
        <h3>Межі <span class="plan__tag">Pro</span></h3>
        <p>Як часто робота заходить на вечори й вихідні, як довго тривають ваші дні та коли вони закінчуються.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌳</div>
        <h3>Скарбничка понаднормових <span class="plan__tag">Pro</span></h3>
        <p>Понаднормові накопичуються тиждень за тижнем — повний день із них можна перетворити на вихідний.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🏷️</div>
        <h3>Теги <span class="plan__tag">Pro</span></h3>
        <p>Позначайте роботу проєктами чи клієнтами, хоч двома одразу, і дивіться, куди пішли години за тиждень чи місяць. Задайте тегу години на тиждень — Desk Hours скаже, коли їх набрано.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛑</div>
        <h3>Час закінчення <span class="plan__tag">Pro</span></h3>
        <p>Нагадування, коли робочий день час завершувати, скільки б годин не набралося, і запитання перед роботою у вихідний.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Віджети й Siri</h3>
        <p>Віджети на екрані «Додому» й екрані блокування, таймер на екрані блокування та в Dynamic Island, кнопка в Пункті керування і Siri.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Фокус із перервами</h3>
        <p>Інтервали фокусу з короткими й довгими перервами в стилі Pomodoro — просто на кільці. Перерви рахуються як робота.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛡️</div>
        <h3>Менше відволікань</h3>
        <p>Оберіть застосунки, які закриті, поки йде таймер: три безкоштовно, скільки завгодно — з Pro.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🖼️</div>
        <h3>Поділіться днем</h3>
        <p>Картинка сьогоднішнього чи будь-якого минулого дня — години, сесії, серія — за бажання на тлі вашого фото.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Приватно</h3>
        <p>Без акаунта, аналітики й реклами. Ваші години залишаються на пристрої. Українською, російською, англійською, німецькою, іспанською, французькою та португальською.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">Як це виглядає</h2>
    <p class="section-subtitle">Спокійні екрани, що показують день, а не панель керування.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Знімки екрана">
    <div class="screenshots__track">
      ${c.shot('today', 'Сьогодні: кільце цілі на день і тиждень')}
      ${c.shot('running', 'Таймер іде, з тегами двох проєктів')}
      ${c.shot('sessions', 'Сесії: кожен відрізок роботи за день')}
      ${c.shot('stats', 'Статистика: години за тиждень проти цілі')}
      ${c.shot('tags', 'Статистика за тегами за місяць')}
      ${c.shot('end-of-day', 'Кінець дня: ціль досягнуто')}
      ${c.shot('plan', 'План на завтра, записаний заздалегідь')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Для кого</h2>
      <p>Для фрилансерів, віддалених працівників і всіх, чий офіс там, де ноутбук, — і хто часто працює далі, коли день давно мав закінчитися.</p>
    </div>
    <div class="panel">
      <h2>Чим він не є</h2>
      <p>Це не інструмент для рахунків: ні ставок, ні інвойсів, ні клієнтів, яких треба заводити. І не «прискорювач продуктивності»: години рахуються, щоб вчасно зупинитися, а не щоб вичавити більше.</p>
      <p>Зроблено одним незалежним розробником.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Безкоштовно — а Pro, коли захочеться більшого</h2>
    <p class="section-subtitle">Безкоштовна частина — це весь робочий день, а не демо.</p>
    <div class="plans">
      <div class="plan">
        <h3>Безкоштовно</h3>
        <ul class="checks checks--small">
          <li>Таймер, цілі на день, тиждень і місяць</li>
          <li>Нагадування зупинитися й нагадування про завершення</li>
          <li>Кінець дня і план на завтра</li>
          <li>Сесії за останні 30 днів</li>
          <li>Віджети, Live Activity, Пункт керування, Siri</li>
          <li>Інтервали фокусу й блокування 3 застосунків</li>
          <li>Резервна копія й відновлення</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Desk Hours Pro <span class="plan__tag">на рік або назавжди</span></h3>
        <ul class="checks checks--small">
          <li>Уся історія</li>
          <li>Теги й картка «Межі»</li>
          <li>Скарбничка понаднормових і вихідні</li>
          <li>Час закінчення й «Не працювати у вихідні»</li>
          <li>Синхронізація iCloud та експорт у CSV</li>
          <li>Блокування будь-якої кількості застосунків, категорій і сайтів</li>
          <li>Річна підписка з безкоштовним пробним періодом або разова покупка</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="container container--text">
    <h2 class="section-title">Запитання</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container cta-section__inner">
    <img src="${c.root}assets/img/icon-128.png" width="72" height="72" alt="" class="cta-section__icon">
    <h2>Закривайте ноутбук вчасно</h2>
    <p>Безкоштовно. Без акаунта.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
