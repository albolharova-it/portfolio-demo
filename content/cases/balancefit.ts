import cover from "@/assets/cases/balancefit/cover.jpg";
import image1 from "@/assets/cases/balancefit/image-1.jpg";
import image2 from "@/assets/cases/balancefit/image-2.jpg";
import image3 from "@/assets/cases/balancefit/image-3.jpg";
import share from "@/assets/cases/balancefit/share.jpg";
import type { Case } from "./types";

/** Texts follow the Behance case (see content/cases/README.md). Body paragraphs are shown in order, with image N after paragraph 1, 3 and 4. */
export const balancefit: Case = {
  slug: "balancefit",
  number: "02",
  year: 2026,
  cover,
  share,
  images: [image1, image2, image3],
  text: {
    en: {
      title: "BalanceFIT — mobile app",
      role: "UI/UX Designer (solo project)",
      type: "Concept · Solo project",
      summary: "Onboarding in 3–4 steps leads to a personal plan.",
      tags: ["UX research", "Competitor analysis", "User persona", "User flow", "UI design", "Mobile design"],
      coverAlt: "A laptop on a white background showing the BalanceFIT slide: a phone with the start screen and a “Sign up” button, tied with white cords over a blurred gym photo",
      shareAlt: "BalanceFIT — fitness and nutrition mobile app concept",
      images: [
        { alt: "Three app screens on a sand background: “Achieve your goals” with a Start button, “Choose your program” with a list of workouts, and “Choose a convenient time” with a workout card", caption: "Onboarding: goal, program, time." },
        { alt: "A user flow diagram: from start through creating an account and confirmation by email or phone to the home page and the menu sections", caption: "The user flow: from the first launch to the home page." },
        { alt: "Two iPhones: the first screen with the line “First results in 30 days!” over a silhouette, and the last screen “Join us” with a QR code", caption: "The first screen and the invitation with a QR code." },
      ],
      body: [
        "BalanceFIT is a concept of a fitness and nutrition mobile app for people who want to keep an active lifestyle and reach their goals. It combines online workouts, personalized meal plans and individual coaching in one place, and helps people track progress, build healthy habits and stay motivated. The main task was an intuitive app that encourages healthy habits and helps users reach fitness and weight-loss goals through personal workout plans, progress tracking, calorie monitoring and motivational support.",
        "I started with research. I compared three fitness apps, FitXpert, PlanFit and BetterMe: what value each gives the user, where it is strong and where it lets people down. Then I described a user persona with her goals, pains and needs, so that every later decision had a real person behind it.",
        "From that I drew the user flow. A new user creates an account, signs in by email or by phone number and confirms it with a code, and lands on the home page. From there the menu leads to the profile, results, workout plan, meal plan, bonuses, settings and support.",
        "The key decision is a personalized onboarding. The app asks about the user's goals, fitness level and lifestyle and, based on that, generates an individual workout and nutrition plan. The home screen then shows the week, a reminder and the day's achievements, so that results come easier and motivation stays.",
        "The design guide keeps it consistent: the BalFit logo, a rounded app icon with the letter B, the Red Rose typeface in regular weight, and a warm gold against a teal background. As a result I designed a functional and visually appealing interface that makes using the app easy and enjoyable, and the project strengthened my digital product design skills.",
      ],
    },
    uk: {
      title: "BalanceFIT — мобільний застосунок",
      role: "UI/UX-дизайнерка (соло-проєкт)",
      type: "Концепт · Соло-проєкт",
      summary: "Онбординг у 3–4 кроки веде до персонального плану.",
      tags: ["UX-дослідження", "Аналіз конкурентів", "Юзер-персона", "User flow", "UI-дизайн", "Мобільний дизайн"],
      coverAlt: "Ноутбук на білому тлі зі слайдом BalanceFIT: телефон зі стартовим екраном і кнопкою «Реєстрація», обвитий білими шнурами на розмитому фото залу",
      shareAlt: "BalanceFIT — концепт мобільного застосунку для фітнесу й харчування",
      images: [
        { alt: "Три екрани застосунку на піщаному тлі: «Досягай своєї цілі» з кнопкою «Старт», «Обирай свою програму» зі списком тренувань і «Обирай зручний час для тренування» з карткою вправи", caption: "Онбординг: ціль, програма, час." },
        { alt: "Схема user flow: від старту через створення акаунта та підтвердження поштою чи телефоном до головної сторінки й розділів меню", caption: "User flow: від першого запуску до головної сторінки." },
        { alt: "Два айфони: перший екран із написом «Перші результати за 30 днів!» на силуеті та останній екран «Приєднуйся!» з QR-кодом", caption: "Перший екран і запрошення з QR-кодом." },
      ],
      body: [
        "BalanceFIT — концепт мобільного застосунку для фітнесу й харчування для людей, які хочуть підтримувати активний спосіб життя та досягати цілей. Він обʼєднує онлайн-тренування, персональні плани харчування й індивідуальний коучинг в одному місці, допомагає відстежувати прогрес, формувати здорові звички й не втрачати мотивацію. Головне завдання — інтуїтивний застосунок, що заохочує здорові звички й допомагає досягати цілей фітнесу та схуднення через персональні плани тренувань, відстеження прогресу, підрахунок калорій і мотиваційну підтримку.",
        "Я почала з дослідження. Порівняла три фітнес-застосунки — FitXpert, PlanFit і BetterMe: яку цінність кожен дає користувачеві, де він сильний, а де підводить. Потім описала юзер-персону з її цілями, болями й потребами, щоб за кожним наступним рішенням стояла жива людина.",
        "Зі зібраного я накреслила user flow. Новий користувач створює акаунт, входить через пошту або номер телефону, підтверджує це кодом і потрапляє на головну сторінку. Звідти меню веде до профілю, результатів, плану тренувань, плану харчування, бонусів, налаштувань і підтримки.",
        "Ключове рішення — персоналізований онбординг. Застосунок питає про цілі, рівень підготовки й спосіб життя та на цій основі генерує індивідуальні плани тренувань і харчування. Головний екран показує тиждень, нагадування й досягнення дня, щоб результат приходив легше, а мотивація не зникала.",
        "Єдність тримає дизайн-гайд: логотип BalFit, заокруглена іконка застосунку з літерою B, шрифт Red Rose у звичайному накресленні й теплий золотий на бірюзовому тлі. У результаті я спроєктувала функціональний і візуально привабливий інтерфейс, яким легко й приємно користуватися, а проєкт підсилив мої навички продуктового дизайну.",
      ],
    },
  },
};
