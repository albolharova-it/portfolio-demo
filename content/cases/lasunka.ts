import cover from "@/assets/cases/lasunka/cover.jpg";
import image1 from "@/assets/cases/lasunka/image-1.jpg";
import image2 from "@/assets/cases/lasunka/image-2.jpg";
import image3 from "@/assets/cases/lasunka/image-3.jpg";
import share from "@/assets/cases/lasunka/share.jpg";
import type { Case } from "./types";

/** Texts follow the Behance case (see content/cases/README.md). Body paragraphs are shown in order, with image N after paragraph 1, 3 and 4. */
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
      role: "UI/UX Designer",
      type: "Concept redesign",
      summary: "There was no online ordering. The redesign makes an order possible in 3–4 steps.",
      tags: ["UI/UX", "Website", "Desktop design", "UI kit", "Figma"],
      coverAlt: "The redesigned Lasunka home page on a laptop on a wooden table: two raspberry ice cream cones and an order button",
      shareAlt: "Lasunka — website redesign concept",
      images: [
        { alt: "A laptop showing the redesigned product catalog page with a title, filter chips and a product card", caption: "The catalog page: one clear title, filters, products." },
        { alt: "A laptop on a dark berry background showing a banner with Lasunka ice cream packs and the text “We value your trust”", caption: "A banner section of the redesigned website." },
        { alt: "UI kit: the navigation bar, filter chips, two brand colours, three Inter text styles and the footer with the hotline number", caption: "The UI kit: navigation, chips, colours, type and footer." },
      ],
      body: [
        "Lasunka is an ice cream brand, and its website is where many people first meet it. In this project I developed a redesign concept for the website. My goal was a modern, vibrant and emotional digital experience that reflects the character of the brand and makes people want to try the product.",
        "The main task was to create a modern, engaging and user-friendly website that keeps the recognizable identity of Lasunka while giving the brand a fresh digital experience. I put the focus on clear navigation, strong product presentation, visual hierarchy and an emotional connection with the user.",
        "I rethought the structure of the website, the way products are presented and the way people move through the content. Appetizing product photography, the colour system, typography and intuitive navigation got particular attention. The order button became the main action, so ordering takes three or four steps.",
        "The design is minimal, clear and well structured. It relies on a clear visual hierarchy, a logical content structure and simple navigation: every screen has a specific purpose, and the consistent flow of content creates a smooth, intuitive experience. The catalog adds filters by type, such as cones, ice lollies and family packs, so people find a flavour faster.",
        "Everything is collected in a small UI kit: a pill-shaped navigation bar, filter chips, buttons, a cream and a wine-red brand colour, the Inter typeface in three weights, and a footer with the hotline. The result is a concept that makes the website more modern and easier to use while preserving the brand's recognizable character.",
      ],
    },
    uk: {
      title: "Lasunka — сайт + застосунок",
      role: "UI/UX-дизайнерка",
      type: "Концептуальний редизайн",
      summary: "Онлайн-замовлення не було. Редизайн дає змогу оформити замовлення за 3–4 кроки.",
      tags: ["UI/UX", "Сайт", "Дизайн для десктопа", "UI-кіт", "Figma"],
      coverAlt: "Редизайн головної сторінки Lasunka на ноутбуці на дерев’яному столі: два ріжки з малиновим морозивом і кнопка замовлення",
      shareAlt: "Lasunka — концепт редизайну сайту",
      images: [
        { alt: "Ноутбук із редизайном сторінки каталогу: заголовок, чипи фільтрів і картка товару", caption: "Сторінка каталогу: один зрозумілий заголовок, фільтри, товари." },
        { alt: "Ноутбук на темному ягідному тлі з банером упаковок морозива Lasunka й написом «Ми цінуємо вашу довіру»", caption: "Банерна секція редизайну сайту." },
        { alt: "UI-кіт: панель навігації, чипи фільтрів, два фірмові кольори, три стилі тексту Inter і футер із номером гарячої лінії", caption: "UI-кіт: навігація, чипи, кольори, шрифт і футер." },
      ],
      body: [
        "Lasunka — бренд морозива, і сайт — це місце, де багато людей знайомляться з ним уперше. У цьому проєкті я розробила концепт редизайну сайту. Моя мета — сучасний, яскравий і емоційний цифровий досвід, який передає характер бренду й змушує захотіти спробувати продукт.",
        "Головне завдання — створити сучасний, привабливий і зручний сайт, що зберігає впізнаваність Lasunka та водночас дає бренду свіжий цифровий досвід. Я зосередилася на зрозумілій навігації, сильній подачі продукту, візуальній ієрархії та емоційному звʼязку з користувачем.",
        "Я переосмислила структуру сайту, подачу продуктів і те, як людина рухається контентом. Особливу увагу приділила апетитним фото продуктів, системі кольорів, типографіці та інтуїтивній навігації. Кнопка замовлення стала головною дією, тож замовлення займає три-чотири кроки.",
        "Дизайн мінімальний, чіткий і добре структурований. Він спирається на зрозумілу візуальну ієрархію, логічну структуру контенту й просту навігацію: кожен екран має свою задачу, а послідовний потік контенту створює плавний, інтуїтивний досвід. У каталозі додано фільтри за типом — ріжки, ескімо, сімейне, — щоб смак знаходився швидше.",
        "Усе зібрано в невеликий UI-кіт: навігація-«пігулка», чипи фільтрів, кнопки, два фірмові кольори (кремовий і винно-червоний), шрифт Inter у трьох накресленнях і футер із гарячою лінією. Результат — концепт, що робить сайт сучаснішим і зручнішим, зберігаючи впізнаваний характер бренду.",
      ],
    },
  },
};
