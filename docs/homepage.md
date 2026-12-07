# Головна сторінка — опис

Опис цільового стану головної: секції від навігації до футера в порядку на сторінці.
Для кожної: `id`, зміст, компоненти й токени системи, поведінка на 375 / 768 / 1024 / 1440 px.
План сайту — [PLAN.md](../PLAN.md); правила системи — [CLAUDE.md](../CLAUDE.md).

## Ширини

| Ширина | Пристрій | Брейкпоінт Tailwind |
|---|---|---|
| 375 | телефон | без префікса (базові стилі) |
| 768 | планшет | `md:` |
| 1024 | ноутбук | `lg:` |
| 1440 | десктоп | `xl:` (від 1280) |

Контейнер секцій: `mx-auto w-full max-w-page` (токен `--container-page`, 80rem), бокові відступи `px-6` (375) → `md:px-8`. Текстові блоки — не ширші за `max-w-text` (36rem). На 1440 контент не ширший за `max-w-page` і стоїть по центру. Горизонтального скролу немає на жодній ширині.

## Порядок секцій

| № | Секція | `id` | Пункт меню |
|---|---|---|---|
| 1 | Шапка й навігація | `top` (тег `header`) | — |
| 2 | Перший екран | `intro` | — |
| 3 | Зміст робіт | `work` | Work |
| 4 | Стрічка навичок | — (декор, `aside`) | — |
| 5 | Кейси | `lasunka`, `balancefit` | — |
| 6 | Як я працюю | `process` | — |
| 7 | Про мене | `about` | About |
| 8 | Контакт і форма | `contact` | Contact |
| 9 | Футер | — (тег `footer`) | — |

Меню веде лише на якорі цієї сторінки. Кожна секція має `aria-labelledby` на свій заголовок `h2` (у першого екрана — `h1`).

---

## 1. Шапка й навігація — `header`

**Зміст.** Імʼя «Alina Bolharova» (посилання на `/`); меню Work · About · Contact (Process не в меню: на 375 чотири пункти не влазять в один рядок); кнопка «Download CV ↓» (`/cv.pdf`, завантаження).

**Система.** `Nav` (стани default, hover, focus, поточний пункт), `Button size="sm"` secondary. Перед шапкою — посилання «Skip to content» (видно лише з фокусом, веде на `main#content`). Пункти меню — зона натискання не нижче 24 px (`py-2`). Перехід до якорів плавний, якщо в системі не вимкнено анімацію (`motion-safe:scroll-smooth`). Імʼя — `text-lead`: нижче за `h1` першого екрана (зауваження ментора 1).

| Ширина | Поведінка |
|---|---|
| 375 | Рядок 1: імʼя ліворуч, кнопка праворуч — видно «CV ↓» (слово «Download» лише для скрінрідера, видно з 768). Рядок 2: меню на всю ширину, пункти в один рядок. Нічого не обрізається. |
| 768 | Те саме, що 375, меню з `gap-6`. |
| 1024 | Один рядок: імʼя ліворуч, меню й кнопка праворуч. |
| 1440 | Як 1024, у межах `max-w-page`. |

## 2. Перший екран — `intro`

**Зміст.**
- `h1`: «UI/UX designer for brands that sell online: a clear catalog, a simple cart, a fast checkout.»
- Під ним: «UI/UX Designer · Warsaw · Open to full-time, project and remote work.»
- Кнопки: «View Lasunka case» (primary, `#lasunka`) і «Contact me» (secondary, `#contact`).
- Фото на першому екрані немає — воно у картці «Про мене» (секція 7).

**Система.** `Button` (одна primary на зону), `h1` — `text-heading` на 375, `text-display` з 768, `text-caption text-ink-muted` для рядка під ним. Надпис «01 About me» над `h1` прибрати.

| Ширина | Поведінка |
|---|---|
| 375 | Одна колонка: `h1` → рядок → кнопки одна під одною на всю ширину. Під першим екраном — зміст робіт. |
| 768 | Одна колонка, кнопки в один рядок. |
| 1024 | Дві колонки (`lg:grid-cols-2`): текст ліворуч по центру висоти кола, зміст робіт (секція 3) праворуч. |
| 1440 | Як 1024; `h1` не ширший за `max-w-text`. |

## 3. Зміст робіт — `work`

**Зміст.** Заголовок «( Selected work )»; кругова композиція «платівка»; 01 Lasunka — website + app; 02 BalanceFIT — mobile app; у центрі «2 cases · Concepts · 2026». У кожного кейсу — превʼю інтерфейсу й власне посилання (зауваження ментора 2).

**Система.** `WorkCard` з обкладинкою `aspect-cover` для превʼю (поки немає скрінів — плейсхолдер з номером), коло — `bg-accent`, текст `text-canvas`. Картки — список `ul`, `gap-4`; коло не ширше за `max-w-md`.

| Ширина | Поведінка |
|---|---|
| 375 | Під першим екраном. Коло на всю ширину контейнера; під ним дві `WorkCard` одна під одною. |
| 768 | Коло до `max-w-md` по центру; картки у дві колонки. |
| 1024 | Права колонка першого екрана: коло, картки під ним у дві колонки. |
| 1440 | Як 1024. |

## 4. Стрічка навичок — `aside`

**Зміст.** «UX/UI design · E-commerce · Mobile apps · Catalog → Cart → Checkout · Figma · Framer» по колу. Декор: `aria-label="What I do"`, повтори — `aria-hidden`.

**Система.** `bg-accent`, `text-canvas`, `text-caption uppercase`.

| Ширина | Поведінка |
|---|---|
| 375–1440 | Один рядок на всю ширину вікна, зайве обрізається (`overflow-hidden`), горизонтального скролу сторінки немає. |

## 5. Кейси — `lasunka`, `balancefit`

**Зміст.**
- 01 «Lasunka — website + app», «Concept redesign». «There was no online ordering. The redesign makes an order possible in 3–4 steps.» Problem: «The order button was hard to find, there was too much information and no clear hierarchy.» What I did (5 пунктів з CV) і фокус (UX research · User flow · … · Figma). Далі — «було / стало», коли будуть скріни.
- 02 «BalanceFIT — mobile app», «Concept · Solo project». «Onboarding in 3–4 steps leads to a personal plan.» About: fitness and nutrition app… What I did (5 пунктів з CV) і фокус.

**Система.** `text-heading` для назви, `text-caption uppercase text-ink-muted` для типу, `text-lead` для підсумку.

| Ширина | Поведінка |
|---|---|
| 375 | Кейси один під одним, `gap-8`. |
| 768 | Дві колонки. |
| 1024 | Дві колонки. |
| 1440 | Дві колонки, текст не ширший за `max-w-text`. |

## 6. Як я працюю — `process`

**Зміст.** «How I work»; 4 картки: 01 Analysis — What blocks the purchase. [User flow] · 02 Path to order — Fewest steps to checkout. [Wireframes] · 03 Hierarchy — One clear main action. [Layouts] · 04 UI kit — Consistent, ready for dev. [Figma UI kit].

**Система.** Картка `rounded-card bg-surface p-6`; мітка `rounded-control bg-accent text-canvas text-caption`.

| Ширина | Поведінка |
|---|---|
| 375 | Одна колонка. |
| 768 | Дві колонки (2 × 2). |
| 1024 | Чотири колонки, мітки внизу карток на одному рівні. |
| 1440 | Чотири колонки. |

## 7. Про мене — `about`

**Зміст.** Картка «About (me)»: фото (`aspect-portrait`), 2 речення про себе, Location — Warsaw, Poland; Role — UI/UX Designer; Languages — Ukrainian (native), English (B2), Polish (upper-intermediate); кнопка «Download CV ↓». Таймлайн Experience (Freelance UI/UX Designer, 2025 – now; Client experience and management, 2022 – now) і Education (IT School, Frusia.pro, GoIT, Uman National University of Horticulture). Списки Skills і Tools.

**Система.** Картка `rounded-card bg-surface`, `Button` secondary, лінія таймлайну `bg-line` (декор), точки `bg-accent`.

| Ширина | Поведінка |
|---|---|
| 375 | Одна колонка: картка → таймлайн → Skills / Tools. |
| 768 | Дві колонки: картка ліворуч, таймлайн праворуч; Skills / Tools на всю ширину нижче, у дві колонки. |
| 1024 | Три колонки: картка, таймлайн, Skills / Tools. |
| 1440 | Три колонки. |

## 8. Контакт і форма — `contact`

**Зміст.** «Contact»; «Open to full-time, project and remote work.»; форма заявки; канали: email, LinkedIn, Behance, Telegram.

**Форма.** Поля: імʼя, email, повідомлення (до 1000 символів), приховане поле-пастка для ботів; кнопка відправки (primary — єдина в зоні); стани: помилки біля полів, відправка, успіх, помилка сервера. Валідація на клієнті при відправці; після першої спроби помилки оновлюються під час введення, фокус — на першому полі з помилкою. Пастка: приховане поле `company` — якщо заповнене, форма показує успіх і нічого не надсилає. Подвійне натискання надсилає один раз (стан «Sending…»). Після успіху фокус на повідомленні, є кнопка «Send another request». Код: `app/contact-form.tsx` (форма), `app/contact-shared.ts` (тексти `formText`, ліміт і перевірка — спільні для клієнта й сервера), `app/actions.ts` (Server Action: повторна перевірка й пастка на сервері, лист через Resend на al.malovanets@gmail.com, `replyTo` — email з форми). Ключ — змінна `RESEND_API_KEY` (`.env.local` локально, Vercel → Environment Variables на живому сайті); у браузер не потрапляє. Відправник `onboarding@resend.dev` — листи йдуть лише на пошту акаунта Resend, поки не підтверджено власний домен.

**Тексти форми** (ліміт повідомлення — 1000 символів):

| Елемент | Текст |
|---|---|
| Заголовок форми | Tell me about your project |
| Імʼя — підпис | Your name |
| Імʼя — порожньо | Enter your name |
| Email — підпис / підказка | Email / I'll reply to this address |
| Email — порожньо | Enter your email |
| Email — неправильний формат | Enter an email like name@example.com |
| Повідомлення — підпис / підказка | Message / What do you need: a website, an app, a redesign? |
| Повідомлення — порожньо | Write a few words about your project |
| Повідомлення — понад ліміт | Keep it under 1000 characters |
| Лічильник | 0 / 1000 |
| Кнопка / під час відправки | Send request / Sending… |
| Успіх | Thank you! Your request is sent. I'll reply to your email. |
| Ще раз | Send another request |
| Помилка сервера | Something went wrong and the request wasn't sent. Try again or email me at al.malovanets@gmail.com |

**Система.** `TextField` для імені й email, `TextArea` з `maxChars={1000}` для повідомлення, `Button` primary. Форма — у картці `rounded-card bg-canvas p-6 text-ink` на вишневому тлі секції.

| Ширина | Поведінка |
|---|---|
| 375 | Одна колонка: заголовок → текст → форма (поля на всю ширину, кнопка на всю ширину) → канали. |
| 768 | Одна колонка, картка форми не ширша за `max-w-text`. |
| 1024 | Дві колонки: текст і канали ліворуч, форма праворуч. |
| 1440 | Як 1024. |

## 9. Футер — `footer`

**Зміст.** «© 2026 Alina Bolharova»; email; посилання LinkedIn, Behance, Telegram (відкриваються в новій вкладці, «↗»); посилання «Back to top» (`#top`).

**Система.** `bg-accent`, `text-canvas`, фокус `outline-canvas`. Посилання — `inline-block py-2`, зона натискання не нижче 24 px.

| Ширина | Поведінка |
|---|---|
| 375 | Елементи один під одним. |
| 768 | Один рядок: © ліворуч, посилання праворуч. |
| 1024 | Один рядок. |
| 1440 | Один рядок у межах `max-w-page`. |

---

## Звірка з системою (30 Nov 2026)

- **Токени.** Усі кольори, розміри шрифту, радіуси й пропорції з опису є в `@theme` (`app/globals.css`). Відступи — лише кроки 2, 3, 4, 6, 8.
- **Брейкпоінти.** У `@theme` не скинуті: `md` 768, `lg` 1024, `xl` 1280 — працюють. Домовленості про ширини в `CLAUDE.md` ще немає — додається на кроці «Каркас».
- **Компоненти.** `Button`, `Nav`, `WorkCard`, `TextField` + новий `TextArea` (з історією в Storybook) покривають усю сторінку.
- **Розбіжності з поточним кодом:** імʼя в шапці зараз `text-display` (має бути `text-lead`); над `h1` стоїть «01 About me»; дві колонки першого екрана вмикаються з `md:`, а за описом — з `lg:`; `WorkCard` на головній не використана; контакт зараз оформлений як `footer`, а за описом це секція `contact` + окремий футер; форми ще немає.
- **Не з системи, а з контенту:** немає скрінів Lasunka і BalanceFIT (превʼю, «було / стало»); таблиця текстів форми з заняття 7 ще не складена.

## Перевірка ширин (7 Dec 2026)

Продакшн-збірка (`next build` + `next start`) у вбудованому браузері, емуляція розміру вікна. Для кожної ширини перевірено: фактичний `innerWidth`, горизонтальний скрол сторінки, елементи, що виходять за правий край (поза контейнерами з `overflow: hidden`), зони натискання посилань, кнопок і полів менші за 24 px, картинки без `alt`, якорі без цілі.

| Потрібна ширина | `innerWidth` | Горизонтальний скрол | За краєм | Зони < 24 px | Проблеми |
|---|---|---|---|---|---|
| 375 | 375 | немає | 0 | 0 | немає |
| 768 | 768 | немає | 0 | 0 | немає |
| 1024 | 1024 | немає | 0 | 0 | немає |
| 1440 | 1440 | немає | 0 | 0 | немає (контент 1280 px по центру) |

Додатково на 375: усі картинки мають `alt`, усі якорі ведуть на наявні секції. Розкладка кожної секції звірена з таблицями вище під час кроку 3.

Обмеження: це емуляція в десктопному браузері, а не реальний пристрій — після деплою переглянути сайт на телефоні.
