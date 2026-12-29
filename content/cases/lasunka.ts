import cover from "@/assets/cases/lasunka/cover.jpg";
import image1 from "@/assets/cases/lasunka/image-1.jpg";
import image2 from "@/assets/cases/lasunka/image-2.jpg";
import image3 from "@/assets/cases/lasunka/image-3.jpg";
import share from "@/assets/cases/lasunka/share.jpg";
import type { Case } from "./types";

/** Placeholder case: texts and pictures are drafts (see content/cases/README.md). Body paragraphs are shown in order, with image N after paragraph 1, 3 and 4. */
export const lasunka: Case = {
  slug: "lasunka",
  number: "01",
  year: 2026,
  cover,
  share,
  images: [image1, image2, image3],
  text: {
  en: {
    title: "Lasunka — website + app",
    role: "UI/UX Designer (research, flows, UI, design system)",
    type: "Concept redesign",
    summary: "A confectionery with no online ordering. The redesign makes an order possible in 3–4 steps, on the website and in the app.",
    tags: ["UX research", "User flow", "Wireframes", "UI design", "Design system", "Responsive"],
    coverAlt: "Lasunka concept: a website mockup and two phone screens with the catalog and the order list",
    shareAlt: "Lasunka — concept redesign: order in 3–4 steps",
    images: [
      { alt: "Two versions of the home page side by side: a crowded grid without hierarchy, and a page with one main action", caption: "Before and after: the page now has one main action." },
      { alt: "Four phone screens: catalog, order list, delivery details and order confirmation", caption: "The order flow: four steps from catalog to confirmation." },
      { alt: "UI kit: five colour swatches, type sample, primary and secondary buttons, a chip and a text field", caption: "The UI kit that the website and the app share." },
    ],
    body: [
      "Lasunka is a confectionery that sells sweets by the box. Customers could look at the catalog but not order: the only way to buy was to call or write in a messenger. For a business whose customers already shop on their phones, that was the biggest gap, and it is where I started.",
      "I began with a usability review of the existing website. Three problems kept coming back. The order button was hard to find, because it sat in the same visual weight as ten other links. The home page tried to show everything at once, so nothing stood out. And there was no hierarchy: prices, promotions and delivery terms competed for the same attention.",
      "Then I drew the path from the first visit to a confirmed order and cut it down to the shortest version: choose, check the order, enter delivery details, confirm. Four steps on a phone, three on a wide screen where the order list stays on the page. I tested the wireframes of that path on paper first, because it is the cheapest place to find a wrong turn.",
      "The interface follows one rule: each screen has one main action. The catalog leads to “Add to order”, the order list to “Checkout”, the delivery form to “Pay”. Buttons, colours and type come from a small UI kit, so the website and the app look like one product and developers get components instead of one-off screens.",
      "The result is a concept, not a launched product, so I measure it by the path rather than by sales: the order that needed a phone call now takes three or four steps. The next step I would take with a real client is a usability test with five customers, to check that the button is found without a hint.",
    ],
  },
  uk: {
    title: "Lasunka — сайт + застосунок",
    role: "UI/UX-дизайнерка (дослідження, flows, UI, дизайн-система)",
    type: "Концептуальний редизайн",
    summary: "Кондитерська без онлайн-замовлень. Редизайн дає змогу оформити замовлення за 3–4 кроки — на сайті й у застосунку.",
    tags: ["UX-дослідження", "User flow", "Вайрфрейми", "UI-дизайн", "Дизайн-система", "Адаптивність"],
    coverAlt: "Концепт Lasunka: макет сайту і два екрани телефона з каталогом та списком замовлення",
    shareAlt: "Lasunka — концептуальний редизайн: замовлення за 3–4 кроки",
    images: [
      { alt: "Дві версії головної сторінки поруч: перевантажена сітка без ієрархії та сторінка з однією головною дією", caption: "До і після: на сторінці тепер одна головна дія." },
      { alt: "Чотири екрани телефона: каталог, список замовлення, дані доставки й підтвердження", caption: "Шлях замовлення: чотири кроки від каталогу до підтвердження." },
      { alt: "UI-кіт: п’ять зразків кольору, зразок шрифту, головна й другорядна кнопки, чип і поле вводу", caption: "UI-кіт, спільний для сайту й застосунку." },
    ],
    body: [
      "Lasunka — кондитерська, що продає солодощі коробками. Каталог можна було переглянути, але замовити не можна: купити можна було лише подзвонивши або написавши в месенджер. Для бізнесу, чиї клієнти вже купують зі смартфона, це була найбільша прогалина, з неї я й почала.",
      "Я почала з перевірки зручності наявного сайту. Три проблеми повторювалися. Кнопку замовлення важко знайти, бо вона мала таку саму візуальну вагу, як десяток інших посилань. Головна сторінка намагалася показати все одразу, тож ніщо не вирізнялося. І не було ієрархії: ціни, акції та умови доставки змагалися за ту саму увагу.",
      "Потім я накреслила шлях від першого візиту до підтвердженого замовлення й скоротила його до найкоротшого: вибрати, перевірити замовлення, ввести дані доставки, підтвердити. Чотири кроки на телефоні й три на широкому екрані, де список замовлення лишається на сторінці. Вайрфрейми цього шляху я спершу перевірила на папері, бо це найдешевше місце, щоб знайти хибний поворот.",
      "Інтерфейс тримається одного правила: на кожному екрані одна головна дія. Каталог веде до «Додати до замовлення», список замовлення — до «Оформити», форма доставки — до «Сплатити». Кнопки, кольори й шрифти беруться з невеликого UI-кіта, тож сайт і застосунок виглядають як один продукт, а розробники отримують компоненти замість окремих екранів.",
      "Результат — концепт, а не запущений продукт, тому міряю його шляхом, а не продажами: замовлення, яке потребувало дзвінка, тепер займає три-чотири кроки. Наступний крок із реальним клієнтом — юзабіліті-тест із п’ятьма покупцями, щоб перевірити, що кнопку знаходять без підказки.",
    ],
  },
  },
};
