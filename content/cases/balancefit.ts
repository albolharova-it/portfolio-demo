import cover from "@/assets/cases/balancefit/cover.jpg";
import image1 from "@/assets/cases/balancefit/image-1.jpg";
import image2 from "@/assets/cases/balancefit/image-2.jpg";
import image3 from "@/assets/cases/balancefit/image-3.jpg";
import share from "@/assets/cases/balancefit/share.jpg";
import type { Case } from "./types";

/** Placeholder case: texts and pictures are drafts (see content/cases/README.md). Body paragraphs are shown in order, with image N after paragraph 1, 3 and 4. */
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
    role: "UI/UX Designer (solo project: research, flows, UI, design system)",
    type: "Concept · Solo project",
    summary: "A fitness and nutrition app. Onboarding in 3–4 steps leads to a personal plan that people can actually follow.",
    tags: ["UX research", "Information architecture", "User flow", "Wireframes", "UI design", "Mobile design"],
    coverAlt: "BalanceFIT concept: three phone screens: a goal question, the personal plan with a progress ring, and a level question",
    shareAlt: "BalanceFIT — mobile app concept: onboarding in 3–4 steps leads to a personal plan",
    images: [
      { alt: "Four onboarding screens: goal, about you, level and the resulting plan", caption: "Onboarding: four short questions, one plan at the end." },
      { alt: "The plan screen with a progress ring, a list of workouts and side cards with weekly progress, streak and next workout", caption: "The plan screen: progress at a glance." },
      { alt: "Design system: buttons, chips, a slider, a workout card, a progress ring and the type sample", caption: "The design system: components for every screen." },
    ],
    body: [
      "BalanceFIT is a concept for a fitness and nutrition app. Many people download an app like this, answer twenty questions, get a generic plan and stop after a week. I wanted to see whether a shorter start and a plan that looks like it was made for one person could change that, so I took the whole project on myself, from research to the design system.",
      "The research began with the scenarios, not the features. I wrote down why someone opens such an app: to start after a break, to keep a habit, to prepare for something. Each scenario needs a different first minute, but all of them fail on the same thing: a long questionnaire before any value is shown.",
      "So the onboarding is four short screens: goal, a few facts about you, your level, and then the plan itself. Each screen asks one thing, the progress is always visible, and the main button stays in the same place. I drew the information architecture around the plan: it is the home screen, and workouts, nutrition and progress are one tap away from it.",
      "The plan screen is the heart of the app. A progress ring shows the week, the list below shows what is next, and two small cards show the streak and the next workout. I kept the screens calm on purpose: a dark background, one light accent and one type family, so numbers and buttons are readable at a glance, including during a workout.",
      "Everything is built from one design system: buttons, chips, sliders, cards and the progress ring, each with its states. It makes the project easy to extend and easy to hand over. As a concept it has no real users yet; the next step I would take is a test of the onboarding with a handful of people who have quit a fitness app before.",
    ],
  },
  uk: {
    title: "BalanceFIT — мобільний застосунок",
    role: "UI/UX-дизайнерка (соло-проєкт: дослідження, flows, UI, дизайн-система)",
    type: "Концепт · Соло-проєкт",
    summary: "Застосунок для фітнесу й харчування. Онбординг у 3–4 кроки веде до персонального плану, якого справді можна дотримуватися.",
    tags: ["UX-дослідження", "Інформаційна архітектура", "User flow", "Вайрфрейми", "UI-дизайн", "Мобільний дизайн"],
    coverAlt: "Концепт BalanceFIT: три екрани телефона — питання про ціль, персональний план із кільцем прогресу й питання про рівень",
    shareAlt: "BalanceFIT — концепт мобільного застосунку: онбординг у 3–4 кроки веде до персонального плану",
    images: [
      { alt: "Чотири екрани онбордингу: ціль, про вас, рівень і готовий план", caption: "Онбординг: чотири короткі питання, наприкінці — план." },
      { alt: "Екран плану з кільцем прогресу, списком тренувань і бічними картками з прогресом тижня, серією та наступним тренуванням", caption: "Екран плану: прогрес одним поглядом." },
      { alt: "Дизайн-система: кнопки, чипи, повзунок, картка тренування, кільце прогресу й зразок шрифту", caption: "Дизайн-система: компоненти для кожного екрана." },
    ],
    body: [
      "BalanceFIT — концепт застосунку для фітнесу й харчування. Багато людей завантажують такий застосунок, відповідають на двадцять питань, отримують безлике планування й кидають за тиждень. Я хотіла перевірити, чи змінить це коротший старт і план, що виглядає зробленим для однієї людини, тому взяла весь проєкт на себе: від дослідження до дизайн-системи.",
      "Дослідження я почала зі сценаріїв, а не з функцій. Записала, чому людина відкриває такий застосунок: щоб почати після перерви, підтримати звичку, підготуватися до події. Кожному сценарію потрібна своя перша хвилина, але всі вони ламаються на одному: довга анкета до того, як людина бачить якусь користь.",
      "Тому онбординг — це чотири короткі екрани: ціль, кілька фактів про вас, рівень і сам план. Кожен екран питає про одне, прогрес завжди видно, а головна кнопка стоїть на тому самому місці. Інформаційну архітектуру я побудувала навколо плану: це головний екран, а тренування, харчування й прогрес — за одним дотиком від нього.",
      "Екран плану — серце застосунку. Кільце прогресу показує тиждень, список нижче — що далі, а дві малі картки — серію й наступне тренування. Екрани я навмисно зробила спокійними: темний фон, один світлий акцент і одна гарнітура, щоб цифри й кнопки читалися одним поглядом, зокрема під час тренування.",
      "Усе зібрано з однієї дизайн-системи: кнопки, чипи, повзунки, картки й кільце прогресу, кожне зі своїми станами. Завдяки цьому проєкт легко розширювати й передавати в розробку. Як концепт він ще не має справжніх користувачів; наступний крок — перевірити онбординг на кількох людях, які вже кидали фітнес-застосунок.",
    ],
  },
  },
};
