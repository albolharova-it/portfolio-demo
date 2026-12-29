/** English copy: the source of the dictionary shape. Ukrainian lives in uk.ts and must have the same keys. */
export const en = {
  meta: {
    title: "Alina Bolharova — UI/UX Designer",
    description: "UI/UX designer for brands that sell online: a clear catalog, a simple cart, a fast checkout.",
    aboutTitle: "About",
    aboutDescription: "Alina Bolharova: UI/UX designer in Warsaw. Experience, education and how I work.",
    contactTitle: "Contact",
    contactDescription: "Write to Alina Bolharova: by email, in a message or with the project form.",
  },
  common: {
    name: "Alina Bolharova",
    skip: "Skip to content",
    mainNavLabel: "Main",
    nav: { home: "Home", about: "About", contact: "Contact" },
    cvLong: "Download CV ↓",
    menu: "Menu",
    close: "Close",
    /** Link to the other language: its own name, written in that language. */
    switchTo: "Українська",
    switchShort: "UA",
    switchLang: "uk",
  },
  footer: {
    copyright: "© 2026 Alina Bolharova",
    top: "Back to top ↑",
  },
  home: {
    intro: {
      title: "UI/UX designer for brands that sell online: a clear catalog, a simple cart, a fast checkout.",
      subtitle: "UI/UX Designer · Warsaw · Open to full-time, project and remote work.",
      viewCase: "View Lasunka case",
      contactMe: "Contact me",
    },
    work: {
      title: "( Selected work )",
      cases: [{ type: "website + app" }, { type: "mobile app" }],
      count: "2 cases",
      caption: "Concepts · 2026",
    },
    ticker: {
      label: "What I do",
      tags: ["UX/UI design", "E-commerce", "Mobile apps", "Catalog → Cart → Checkout", "Figma", "Framer"],
    },
    cases: {
      didLabel: "What I did",
      focusLabel: "Focus: ",
      items: [
        {
          title: "Lasunka — website + app",
          meta: "Concept redesign",
          summary: "There was no online ordering. The redesign makes an order possible in 3–4 steps.",
          contextLabel: "Problem",
          problem: "The order button was hard to find, there was too much information and no clear hierarchy.",
          did: [
            "UX analysis of usability and navigation",
            "A faster, simpler ordering flow",
            "Wireframes and high-fidelity UI",
            "Visual style and design system",
            "Responsive layouts and a Figma prototype",
          ],
          focus: ["UX research", "User flow", "Wireframes", "UI design", "Prototyping", "Design system", "Responsive design"],
        },
        {
          title: "BalanceFIT — mobile app",
          meta: "Concept · Solo project",
          summary: "Onboarding in 3–4 steps leads to a personal plan.",
          contextLabel: "About",
          problem:
            "A fitness and nutrition app that helps people follow personal workout programs and keep healthy habits.",
          did: [
            "Research of user needs and key scenarios",
            "User flows and information architecture",
            "Wireframes and interactive prototypes",
            "The complete mobile UI and design system",
            "Key screens: workouts, progress tracking, personal plans",
          ],
          focus: ["UX research", "Information architecture", "User flow", "Wireframes", "UI design", "Mobile design"],
        },
      ],
    },
    process: {
      title: "How I work",
      outputLabel: "Output: ",
      steps: [
        { title: "Analysis", text: "What blocks the purchase.", output: "User flow" },
        { title: "Path to order", text: "Fewest steps to checkout.", output: "Wireframes" },
        { title: "Hierarchy", text: "One clear main action.", output: "Layouts" },
        { title: "UI kit", text: "Consistent, ready for dev.", output: "Figma UI kit" },
      ],
    },
    about: {
      title: "About (me)",
      photoAlt: "Alina Bolharova, UI/UX designer",
      text: "I’m a UI/UX designer in Warsaw with a year of hands-on work on websites and mobile apps, from research to a design system in Figma. Years in client experience taught me to listen to people and work closely with teams.",
      link: "More about me",
    },
    contact: {
      title: "Contact",
      text: "Open to full-time, project and remote work.",
      more: "Prefer email or another channel?",
      moreLink: "See all contact options",
    },
  },
  about: {
    photoAlt: "Alina Bolharova, UI/UX designer",
    role: "UI/UX Designer · Warsaw",
    bio: [
      "I design interfaces for brands that sell online: a clear catalog, a simple cart, a fast checkout. A year of hands-on work on websites and mobile apps, from research to a finished design system.",
      "Years in client service taught me what customers actually struggle with. I bring that into every screen I design.",
    ],
    facts: [
      { label: "Location", value: "Warsaw, Poland" },
      { label: "Role", value: "UI/UX Designer" },
      { label: "Languages", value: "Ukrainian (native), English (B2), Polish (upper-intermediate)" },
    ],
    experienceTitle: "Experience",
    experience: [
      {
        period: "2025 – now",
        title: "Freelance UI/UX Designer",
        text: "Websites and mobile apps for clients and personal projects: UX research, user flows, wireframes, UI, prototypes and design systems.",
      },
      {
        period: "2022 – now",
        title: "Client experience and management",
        text: "From administrator to salon and clinic director: team and client management, social media, daily operations.",
      },
    ],
    educationTitle: "Education",
    education: [
      { period: "2026", title: "IT School", text: "UI/UX Engineering" },
      { period: "2026", title: "Frusia.pro", text: "UI/UX Design" },
      { period: "2025 – 2026", title: "GoIT", text: "UI/UX Design" },
      { period: "2018 – 2021", title: "Uman National University of Horticulture", text: "University degree" },
    ],
    approachTitle: "How I work",
    approach:
      "I find what blocks the purchase, shorten the path to the order, give each screen one clear main action, and collect it all in a UI kit that developers can use. Figma and FigJam are my main tools.",
    ctaTitle: "Have a project?",
    cta: "I’m open to full-time, project and remote work. Describe your project, and I’ll reply with questions or a plan.",
    ctaButton: "Contact me",
  },
  contact: {
    title: "Contact",
    intro: "Open to full-time, project and remote work. Write to me about your project.",
    reply: "I reply the same or the next working day.",
    writeTitle: "Write a message",
  },
  copy: {
    label: "Copy email",
    copied: "Copied ✓",
    copiedStatus: "Email copied to the clipboard",
    failed: "Couldn’t copy. Select the address and copy it by hand.",
  },
  form: {
    title: "Tell me about your project",
    name: { label: "Your name", empty: "Enter your name" },
    email: {
      label: "Email",
      hint: "I'll reply to this address",
      empty: "Enter your email",
      invalid: "Enter an email like name@example.com",
    },
    message: {
      label: "Message",
      hint: "What do you need: a website, an app, a redesign?",
      empty: "Write a few words about your project",
      tooLong: "Keep it under 1000 characters",
    },
    submit: "Send request",
    sending: "Sending…",
    success: "Thank you! Your request is sent. I'll reply to your email.",
    again: "Send another request",
    serverError: "Something went wrong and the request wasn't sent. Try again or email me at al.malovanets@gmail.com",
  },
};

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : { [K in keyof T]: Widen<T[K]> };

/** Shape every language must follow. */
export type Dictionary = Widen<typeof en>;
