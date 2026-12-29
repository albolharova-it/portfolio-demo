import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ComponentType } from "react";
import { useState } from "react";
import { MenuButton, Nav } from "./Nav";

type Args = {
  current: "/" | "/about" | "/contact" | "none";
  stacked: boolean;
  contactDisabled: boolean;
  disabledReason: string;
};

const meta = {
  title: "Components/Nav",
  // Controls drive flat args; render maps them onto the component's props.
  component: Nav as unknown as ComponentType<Args>,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Головна навігація сайту: пункти меню великими літерами.

**Параметри.**
- \`items\` — список пунктів: \`{ label, href }\` або вимкнений \`{ label, disabled: true, disabledReason }\`.
- \`current\` — \`href\` поточної сторінки чи розділу; пункт підкреслюється й отримує \`aria-current="page"\`.
- \`label\` — назва навігації для екранних читачів, за замовчуванням \`"Main"\`.
- \`stacked\` — пункти стовпчиком до \`lg\` (для панелі мобільного меню), рядком з \`lg\`. Зона натискання пункту в стовпчику — не менше 44 px.
- \`onNavigate\` — викликається, коли обрано пункт (шапка так закриває меню).

**Мобільне меню.** \`MenuButton\` (\`open\`, \`controls\`, \`onClick\`, \`openLabel\`, \`closeLabel\`) показується до \`lg\`: кнопка-іконка (три риски / хрестик), зона 48 px, \`aria-expanded\`, \`aria-controls\`; назву для екранних читачів задають \`openLabel\` / \`closeLabel\` (за замовчуванням «Menu» / «Close», на сайті — мовою сторінки). У шапці (\`SiteHeader\`) на 375 і 768 px пункти й кнопка CV сховані за ним, Escape закриває меню й повертає фокус на кнопку.

**Стани.** default: текст \`ink\`. hover: підкреслення. focus: контур \`accent\`. Поточний пункт: підкреслення. disabled: текст \`ink-muted\`, не посилання, поруч пояснення \`text-caption\` у дужках.

**Токени.** \`ink\`, \`ink-muted\`, \`accent\`, \`rounded-control\` (форма контуру фокусу), \`text-body\`, \`text-caption\`; відступи \`gap-6\`, \`gap-2\`.

**Коли використовувати.** Шапка сайту, перехід між розділами. Не для дій (для них \`Button\`). Перевір зону натискання й відкрите меню кнопкою Viewport у верхній панелі Storybook.

**Як брати в код.**
\`\`\`tsx
import { Nav } from "@/components/Nav";

<Nav current="/about" items={[
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    current: { control: "select", options: ["/", "/about", "/contact", "none"], description: "Поточний пункт" },
    stacked: { control: "boolean", description: "Пункти стовпчиком до lg (панель мобільного меню)" },
    contactDisabled: { control: "boolean", description: "Вимкнути пункт Contact" },
    disabledReason: { control: "text" },
  },
  args: {
    current: "/",
    stacked: false,
    contactDisabled: false,
    disabledReason: "coming soon",
  },
  render: ({ current, stacked, contactDisabled, disabledReason }) => (
    <Nav
      current={current === "none" ? undefined : current}
      stacked={stacked}
      items={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        contactDisabled
          ? { label: "Contact", disabled: true, disabledReason }
          : { label: "Contact", href: "/contact" },
      ]}
    />
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function MenuDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-start gap-4">
      <MenuButton open={open} controls="demo-menu" onClick={() => setOpen((v) => !v)} />
      <div id="demo-menu" className={open ? "block" : "hidden"}>
        <Nav
          stacked
          current="/"
          items={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ]}
        />
      </div>
    </div>
  );
}

/** Menu button of the mobile header (visible below 1024 px). */
export const MobileMenuButton: StoryObj = {
  render: () => <MenuDemo />,
};
