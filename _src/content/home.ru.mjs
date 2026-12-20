// Russian home page: the same facts as home.en.mjs (see the notes there),
// in the app's own words (lib/l10n/app_ru.arb). The app addresses the user
// as «вы».

const faq = [
  ['Desk Hours бесплатный?',
    'Да. Таймер, цели на день, неделю и месяц, напоминания, виджеты и история за последние 30 дней бесплатны навсегда. Desk Hours Pro добавляет всю историю, теги, границы, копилку сверхурочных, время окончания, синхронизацию iCloud и не только.'],
  ['Как устроен Pro?',
    'Выберите годовую подписку — она начинается с бесплатного пробного периода — или купите Pro один раз навсегда. Любой вариант открывает Pro и на iPhone, и на iPad. Подписку можно отменить в любой момент в подписках вашего Apple Account.'],
  ['Что будет с данными, если Pro закончится?',
    'Ничего не удалится. Функции Pro встанут на паузу, а история, теги и выходные вернутся, как только Pro снова будет у вас.'],
  ['Нужен ли аккаунт?',
    'Нет. Ни регистрации, ни аналитики, ни рекламы. Ваши часы хранятся на устройстве, а с синхронизацией iCloud — в вашем собственном iCloud; мы их не видим.'],
  ['Работает ли на Mac?',
    'Пока нет. Сейчас Desk Hours есть для iPhone и iPad; версия для Mac с таймером в строке меню готовится.'],
  ['Можно ли выставлять по нему счета клиентам?',
    'Это не инструмент для счетов: ставок и инвойсов нет. Теги показывают, сколько времени ушло на каждый проект или клиента, а экспорт в CSV даёт все сессии в таблице.'],
];

export default c => ({
  appName: 'Desk Hours: учёт рабочего времени',
  title: 'Desk Hours — учёт рабочих часов, который напомнит остановиться',
  description: 'Учёт рабочего времени на iPhone и iPad с целью на день и напоминанием, когда пора закрывать ноутбук. Без аккаунта и рекламы.',
  lastmod: '2026-11-25',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">Приложение для iPhone и iPad</p>
      <h1 class="hero__title">Трекер рабочего времени, <span class="accent">который напомнит остановиться</span></h1>
      <p class="hero__subtitle">
        Задайте цель на день и запустите таймер. Desk Hours считает время, пока вы работаете: предупредит за полчаса
        до цели и напомнит, когда она достигнута, даже если приложение закрыто. И никогда не позовёт работать больше.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Бесплатно · Без аккаунта · Без рекламы</p>
    </div>
    <div class="hero__media">
      ${c.shot('running', 'Экран «Сегодня» в Desk Hours: таймер идёт, кольцо заполняется к цели на день', 'shot--hero')}
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">Одно кольцо, одна цель</h2>
      <p class="lead">
        Кольцо на экране «Сегодня» заполняется, пока вы работаете. Пауза на обед, стоп, когда закончили; сессия,
        которая идёт через полночь, делится между двумя днями, а забытый таймер исправляется одним касанием.
      </p>
      <p class="lead">
        Когда цель достигнута, Desk Hours скажет об этом и поможет закончить день — коротким планом на завтра.
      </p>
    </div>
    <ul class="checks">
      <li>Цели на день, неделю и месяц — по вашим рабочим дням</li>
      <li>Баланс недели: переработали в один день — остаток недели станет легче</li>
      <li>Напоминание о завершении перед целью или временем окончания</li>
      <li>Таймер на экране блокировки, пока вы работаете</li>
    </ul>
  </div>
</section>

<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Всё для рабочего дня, у которого есть конец</h2>
    <p class="section-subtitle">Таймер, цель и напоминание — и всё, что помогает работе оставаться в своих часах.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">⏱️</div>
        <h3>Таймер с целью</h3>
        <p>Старт, пауза, стоп. Кольцо показывает сегодняшний день против цели.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔔</div>
        <h3>Напоминание остановиться</h3>
        <p>Предупреждение за полчаса до цели и напоминание, когда она достигнута. Их планирует само устройство, так что они приходят и при закрытом приложении.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌅</div>
        <h3>Конец дня</h3>
        <p>Когда цель выполнена: что вы сделали сегодня и несколько дел на завтра — записанных, чтобы они могли подождать.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📅</div>
        <h3>Сессии</h3>
        <p>Каждый отрезок работы по дням. Добавьте забытое время, поправьте начало или конец, загляните в любой день.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📊</div>
        <h3>Статистика</h3>
        <p>Неделя и месяц в часах, по дням, против ваших целей.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌙</div>
        <h3>Границы <span class="plan__tag">Pro</span></h3>
        <p>Как часто работа заходит на вечера и выходные, как долго длятся ваши дни и когда они заканчиваются.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌳</div>
        <h3>Копилка сверхурочных <span class="plan__tag">Pro</span></h3>
        <p>Сверхурочные копятся неделя за неделей — полный день из них можно превратить в выходной.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🏷️</div>
        <h3>Теги <span class="plan__tag">Pro</span></h3>
        <p>Отмечайте работу проектами или клиентами, хоть двумя сразу, и смотрите, куда ушли часы за неделю или месяц. Задайте тегу часы в неделю — Desk Hours скажет, когда они набраны.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛑</div>
        <h3>Время окончания <span class="plan__tag">Pro</span></h3>
        <p>Напоминание, когда рабочий день пора заканчивать, сколько бы часов ни набралось, и вопрос перед работой в выходной.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Виджеты и Siri</h3>
        <p>Виджеты на экране «Домой» и экране блокировки, идущий таймер на экране блокировки и в Dynamic Island, кнопка в Пункте управления и Siri.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Фокус с перерывами</h3>
        <p>Интервалы фокуса с короткими и длинными перерывами в стиле Pomodoro — прямо на кольце. Перерывы считаются работой.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🛡️</div>
        <h3>Меньше отвлечений</h3>
        <p>Выберите приложения, которые закрыты, пока идёт таймер: три бесплатно, сколько угодно — с Pro.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🖼️</div>
        <h3>Поделитесь днём</h3>
        <p>Картинка сегодняшнего или любого прошедшего дня — часы, сессии, серия — при желании на фоне вашего фото.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Приватно</h3>
        <p>Без аккаунта, аналитики и рекламы. Ваши часы остаются на устройстве. На русском, украинском, английском, немецком, испанском, французском и португальском.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">Как это выглядит</h2>
    <p class="section-subtitle">Спокойные экраны, которые показывают день, а не панель управления.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Скриншоты">
    <div class="screenshots__track">
      ${c.shot('today', 'Сегодня: кольцо цели на день и неделя')}
      ${c.shot('running', 'Таймер идёт, с тегами двух проектов')}
      ${c.shot('sessions', 'Сессии: каждый отрезок работы за день')}
      ${c.shot('stats', 'Статистика: часы за неделю против цели')}
      ${c.shot('tags', 'Статистика по тегам за месяц')}
      ${c.shot('end-of-day', 'Конец дня: цель достигнута')}
      ${c.shot('plan', 'План на завтра, записанный заранее')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Для кого</h2>
      <p>Для фрилансеров, удалёнщиков и всех, чей офис там, где ноутбук, — и кто часто продолжает работать, когда день давно должен был закончиться.</p>
    </div>
    <div class="panel">
      <h2>Чем он не является</h2>
      <p>Это не инструмент для счетов: ни ставок, ни инвойсов, ни клиентов, которых надо заводить. И не «ускоритель продуктивности»: часы считаются, чтобы вовремя остановиться, а не чтобы выжать больше.</p>
      <p>Сделано одним независимым разработчиком.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Бесплатно — а Pro, когда захочется большего</h2>
    <p class="section-subtitle">Бесплатная часть — это весь рабочий день, а не демо.</p>
    <div class="plans">
      <div class="plan">
        <h3>Бесплатно</h3>
        <ul class="checks checks--small">
          <li>Таймер, цели на день, неделю и месяц</li>
          <li>Напоминание остановиться и напоминание о завершении</li>
          <li>Конец дня и план на завтра</li>
          <li>Сессии за последние 30 дней</li>
          <li>Виджеты, Live Activity, Пункт управления, Siri</li>
          <li>Интервалы фокуса и блокировка 3 приложений</li>
          <li>Резервная копия и восстановление</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Desk Hours Pro <span class="plan__tag">на год или навсегда</span></h3>
        <ul class="checks checks--small">
          <li>Вся история</li>
          <li>Теги и карточка «Границы»</li>
          <li>Копилка сверхурочных и выходные</li>
          <li>Время окончания и «Не работать в выходные»</li>
          <li>Синхронизация iCloud и экспорт в CSV</li>
          <li>Блокировка любого числа приложений, категорий и сайтов</li>
          <li>Годовая подписка с бесплатным пробным периодом или разовая покупка</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="container container--text">
    <h2 class="section-title">Вопросы</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container cta-section__inner">
    <img src="${c.root}assets/img/icon-128.png" width="72" height="72" alt="" class="cta-section__icon">
    <h2>Закрывайте ноутбук вовремя</h2>
    <p>Бесплатно. Без аккаунта.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
