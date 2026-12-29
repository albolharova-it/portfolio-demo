@AGENTS.md

## Стек
Next.js (App Router), TypeScript, Tailwind.

## Робота з Git
Уся робота в гілці main. Нових гілок не створюй, поки я прямо не
попрошу. Пуш у main публікує сайт, тому перед пушем питай мене.

## Токени
Значення живуть тільки в `@theme` у `app/globals.css`; стандартні
кольори, розміри шрифту, радіуси й пропорції Tailwind скинуто, тож
працюють лише класи нижче. Огляд — Storybook, Foundations/Tokens.

- Кольори (за роллю): `canvas` (фон сторінки; текст на accent),
  `surface` (картки й поля), `line` (лише декор: розділювачі, рамки
  карток), `accent` (кнопки, посилання, контур фокусу), `ink` (текст),
  `ink-muted` (підписи; межа полів і кнопок без заливки), `danger`
  (помилка: текст, межа й іконка поля, завжди разом із текстом).
- Шрифт: одна гарнітура Mate (`font-sans`), насиченість 400.
  Розміри: `text-caption`, `text-body`, `text-lead`, `text-heading`,
  `text-display` (висота рядка й трекінг задані в парі з розміром).
- Радіуси: `rounded-control` (кнопки, поля), `rounded-card` (картки,
  фото).
- Пропорції: `aspect-cover` (обкладинка роботи), `aspect-portrait`
  (портрет).
- Відступи: лише кроки 2, 3, 4, 6, 8 (`p-4`, `gap-6`…).

## Розкладка і ширини
- Перевіряємо 4 ширини: 375 (телефон, базові стилі), 768 (`md:`),
  1024 (`lg:`), 1440 (`xl:`, від 1280). Брейкпоінти — стандартні
  Tailwind, у `@theme` не скидаються.
- Кожна секція — у контейнері `mx-auto w-full max-w-page px-6 md:px-8`
  (у `app/page.tsx` — константа `container`). `max-w-page` — ширина
  контенту, `max-w-text` — довжина рядка для текстових блоків.
  `max-w-7xl`, `max-w-xl` та інші стандартні ширини не використовуй.
- Стилі пишемо від 375 угору (mobile-first). Горизонтального скролу
  сторінки немає на жодній ширині.
- Порядок секцій, `id` і поведінка на ширинах — в описах сторінок
  ([layout](docs/layout.md), [головна](docs/homepage.md),
  [Про мене](docs/about.md), [Контакти](docs/contact.md)); сторінки мають
  збігатися з ними за складом, порядком і `id`. Меню веде лише на наявні
  сторінки; якорі головної пишемо як `/#id`.
- Шапку й футер підключає лише `app/[lang]/layout.tsx` (кореневий layout, без `'use client'`);
  у `page.tsx` їх немає.

## Мови
Сайт двома мовами: англійська (за замовчуванням) і українська.
- Адреси: англійська без префікса (`/`, `/about`, `/contact`), українська з
  `/uk` (`/uk`, `/uk/about`, `/uk/contact`). Сторінки лежать у `app/[lang]/`;
  `proxy.ts` перепише `/about` на `/en/about` усередині й прибере префікс
  `/en` з адреси. Посилання на сторінки пишемо через `localePath(lang, path)`.
- Усі тексти — у словниках `app/i18n/en.ts` (джерело структури) і
  `app/i18n/uk.ts` (той самий тип `Dictionary`). Нового тексту в
  компоненті сторінки не пиши: додай ключ в обидва словники.
  Компоненти системи тексти беруть пропсами (`CopyButton`, `MenuButton`).
- Мова перемикається в шапці (`SiteHeader`): кнопка «UA»/«EN» біля імені на всіх ширинах; веде на ту
  саму сторінку іншою мовою. Назви файлів, id секцій і адреси сторінок
  однакові в обох мовах.
- Кирилиця малюється запасним шрифтом Georgia (див. «Правила»).

## Кейси
- Дані кейсів — `content/cases` (по файлу на кейс: тексти двома мовами,
  рік, картинки; список — `index.ts`, адреси — `slugs.ts`). Сторінка —
  `app/[lang]/cases/[slug]/page.tsx`, опис — [docs/case.md](docs/case.md).
  Картинки кейсів — у `assets/cases/<slug>/`, імпортом: обкладинка й
  картинки в тексті 4:3 (`aspect-cover`), `share.jpg` 1200×630.
- Шерінг (Open Graph, Twitter) будує `app/seo.ts` від `siteUrl`;
  спільна картинка сайту — `assets/share.jpg`.

## Компоненти
Лежать у `components/`; поруч — історія `<Назва>.stories.tsx` з
Controls і docs (Storybook: `npm run storybook`).

- `Button` — primary (одна на зону) і secondary; розміри `md`
  (основні кнопки) і `sm` (компактна, великими літерами, у шапці);
  `href` дає посилання, `download` — завантаження файлу.
  Стани: default, hover, focus, disabled з `disabledReason`.
- `TextField` — поле з `label`, `hint`, `error`. Стани: default,
  hover, focus, disabled з `disabledReason`, помилка.
- `TextArea` — багаторядкове поле: `label`, `hint`, `error`,
  `maxChars` (лічильник «0 / 1000», мʼякий ліміт). Стани як у
  `TextField`; лічильник понад ліміт — `danger`.
- `WorkCard` — картка кейсу: обкладинка, номер, назва, тип, `href`.
  Стани: default, hover, focus, disabled з `disabledReason`.
- `Nav` — навігація; `current` позначає поточний пункт, `stacked` —
  стовпчик до `lg` для панелі мобільного меню. Стани: default, hover,
  focus, поточний, вимкнений пункт з поясненням. Поруч `MenuButton`
  (кнопка-іконка меню до `lg`, зона 48 px).
- `LaptopScreen` — ноутбук, на екрані якого вся довга сторінка сайту; екран
  прокручується (колесо, свайп, стрілки у фокусі). Для кейсів (`scrollImages`).
- `CopyButton` — копіює текст (пошту) в буфер; після натискання
  «Copied ✓», помилка — текстом `danger`.

Новий компонент чи зміна стану — одразу оновлюй його історію, docs і
цей список.

## Правила
- Шапка і футер — лише в [app/[lang]/layout.tsx](app/[lang]/layout.tsx), сторінки їх не
  повторюють.
- Тільки токени: жодних hex/rgb, стандартних класів Tailwind поза
  системою (`text-white`, `text-sm`…) і значень у квадратних дужках.
  Нового кольору, розміру чи радіуса не додавай — запитай.
- Межу інтерактивного елемента не бери з `line`; для неї `ink-muted`
  (контраст не менше 3:1). Текст — не нижче 4.5:1 до свого фону;
  `ink-muted` на `accent` не став.
- Кожен компонент має стани default, hover, focus, disabled (поле
  форми — ще помилку). Фокус не прибирай. Поруч із disabled завжди
  текст-пояснення. Active і loading — лише коли потрібні.
- Одна primary-кнопка на зону; підпис кнопки називає, що відкриється
  («View Lasunka case»).
- Сторінки сайту збирай з компонентів системи. Тимчасових
  сторінок-перевірок не створюй: огляд системи — у Storybook.
- Картинки компонентів і сторінок — у `assets/`, імпортом; розмір
  через `aspect-*`.
- Кирилиці в Mate немає: для неї лишається запасний Georgia, `cyrillic`
  у `fonts.ts` не додавай.
- Storybook збирається разом із сайтом (`npm run build` →
  `public/storybook`) і відкривається на сайті за адресою `/storybook`.

## Посилання
- План сайту: [PLAN.md](PLAN.md)
- Опис спільного layout: [docs/layout.md](docs/layout.md)
- Опис головної (секції, id, поведінка на 375/768/1024/1440): [docs/homepage.md](docs/homepage.md)
- Опис «Про мене»: [docs/about.md](docs/about.md)
- Опис «Контакти»: [docs/contact.md](docs/contact.md)
- Опис сторінки кейса: [docs/case.md](docs/case.md)
- Сайт: https://portfolio-demo-delta-lime.vercel.app
- Storybook: https://portfolio-demo-delta-lime.vercel.app/storybook
- Токени: `app/globals.css` (`@theme`); огляд — Storybook,
  Foundations/Tokens:
  https://portfolio-demo-delta-lime.vercel.app/storybook/index.html?path=/docs/foundations-tokens--docs
