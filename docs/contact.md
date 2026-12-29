# Сторінка «Контакти» (`/contact`) — опис

Секції від шапки до футера в порядку на сторінці. Шапку й футер дає [layout](layout.md). Меню на цій сторінці позначає «Contact».
Контейнер — `container` з `app/site.ts`. Горизонтального скролу немає на жодній ширині.

| № | Секція | `id` |
|---|---|---|
| 1 | Контакти: пошта, канали, час відповіді | `contact-intro` |
| 2 | Форма заявки | `write` |

**Мови.** Текст сторінки — в `app/i18n/en.ts` і `uk.ts`; українська версія — на `/uk/contact` з тими самими секціями й `id`.

## 1. Контакти — `contact-intro`

**Зміст.** `h1` «Contact»; «Open to full-time, project and remote work. Write to me about your project.»; пошта текстом (`mailto:`, відкриває поштову програму); кнопка «Copy email» (після натискання «Copied ✓», екранний читач чує повідомлення); канали LinkedIn, Behance, Telegram (нова вкладка, «↗»); рядок «I reply the same or the next working day.»
**Система.** `CopyButton` (secondary), `text-lead` для пошти, `text-caption text-ink-muted` для рядка про час відповіді. Зона посилань — `inline-block py-2`.

## 2. Форма заявки — `write`

**Зміст.** `h2` «Write a message»; картка з формою `ContactForm` (`app/contact-form.tsx`) — той самий компонент, що в секції `contact` на головній, без копії. Поля, тексти й стани — у [homepage.md](homepage.md), секція «Контакт і форма».
**Система.** Картка `rounded-card border border-line bg-canvas p-6`.

| Ширина | Поведінка |
|---|---|
| 375 | Одна колонка: контакти → форма; кнопки на всю ширину не розтягуються, але не виходять за контейнер. |
| 768 | Одна колонка, картка форми не ширша за `max-w-text`. |
| 1024 | Дві колонки: контакти ліворуч, форма праворуч. |
| 1440 | Як 1024, у межах `max-w-page`. |
