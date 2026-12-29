# Сторінка «Про мене» (`/about`) — опис

Секції від шапки до футера в порядку на сторінці. Шапку й футер дає [layout](layout.md). Меню на цій сторінці позначає «About».
Контейнер — `container` з `app/site.ts`; текстові блоки — не ширші за `max-w-text`. Горизонтального скролу немає на жодній ширині.

| № | Секція | `id` |
|---|---|---|
| 1 | Про мене: фото, імʼя, біо, факти, CV | `about-intro` |
| 2 | Досвід | `experience` |
| 3 | Освіта | `education` |
| 4 | Як я працюю | `approach` |
| 5 | Заклик | `about-contact` |

Секції 1–3 ідуть двома колонками на 1024+: ліворуч секція 1, праворуч 2 і 3 одна під одною.

**Мови.** Текст сторінки — в `app/i18n/en.ts` і `uk.ts`; українська версія — на `/uk/about` з тими самими секціями й `id`.

## 1. Про мене — `about-intro`

**Зміст.** Фото (`next/image`, `alt` «Alina Bolharova, UI/UX designer», `aspect-portrait`); `h1` «Alina Bolharova»; рядок «UI/UX Designer · Warsaw»; біо з двох абзаців (про що я проєктую і чому клієнтський досвід важливий); факти Location, Role, Languages; кнопка «Download CV ↓».
**Система.** Картка `rounded-card bg-surface p-6`, `h1` — `text-heading` на 375, `text-display` з 768, `Button` secondary.

| Ширина | Поведінка |
|---|---|
| 375 | Одна колонка, картка на всю ширину; кнопка CV на всю ширину картки. |
| 768 | Одна колонка, фото на всю ширину картки. |
| 1024 | Дві колонки: картка ліворуч, досвід і освіта праворуч. |
| 1440 | Як 1024, у межах `max-w-page`. |

## 2. Досвід — `experience`

**Зміст.** `h2` «Experience»; таймлайн: Freelance UI/UX Designer (2025 – now), Client experience and management (2022 – now).
**Система.** Лінія таймлайну `bg-line` (декор), точки `bg-accent`, назва `text-accent uppercase`.
Ширини: одна колонка на 375 і 768; права колонка на 1024 і 1440.

## 3. Освіта — `education`

**Зміст.** `h2` «Education»; IT School, Frusia.pro, GoIT, Uman National University of Horticulture.
Ширини: як у «Досвіді».

## 4. Як я працюю — `approach`

**Зміст.** `h2` «How I work»; один абзац: що блокує покупку, скорочення шляху до замовлення, одна головна дія на екрані, UI-кіт для розробників; основні інструменти — Figma і FigJam.
**Система.** `text-heading`, текст `max-w-text`.
Ширини: одна колонка на всіх; на 1440 не ширша за `max-w-text`.

## 5. Заклик — `about-contact`

**Зміст.** `h2` «Have a project?»; «I’m open to full-time, project and remote work. Describe your project, and I’ll reply with questions or a plan.»; кнопка «Contact me» (primary, `/contact`).
**Система.** Картка `rounded-card bg-surface p-6`, `Button` primary.

| Ширина | Поведінка |
|---|---|
| 375 | Картка на всю ширину, кнопка під текстом. |
| 768–1440 | Те саме, текст не ширший за `max-w-text`. |
