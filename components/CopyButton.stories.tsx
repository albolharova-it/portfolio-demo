import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CopyButton } from "./CopyButton";

const meta = {
  title: "Components/CopyButton",
  component: CopyButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Кнопка, що копіює текст (пошту) в буфер обміну.

**Параметри.**
- \`text\` — що копіювати.
- \`label\` — підпис до копіювання, за замовчуванням \`"Copy email"\`.

**Стани.** default: secondary-кнопка. hover, focus: як у \`Button\`. Після натискання: підпис «Copied ✓» на 2 секунди, екранний читач чує «Email copied to the clipboard». Помилка (браузер не дав доступу до буфера): поруч текст \`danger\` «Couldn’t copy…». Disabled немає: дія завжди доступна.

**Токени.** Ті самі, що в \`Button\`, плюс \`danger\`, \`text-caption\`; відступ \`gap-3\`.

**Коли використовувати.** Поруч із поштою на сторінці «Контакти». Не для завантаження файлів (для них \`Button\` з \`download\`).

**Як брати в код.**
\`\`\`tsx
import { CopyButton } from "@/components/CopyButton";

<CopyButton text="name@example.com" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    text: { control: "text", description: "Що копіювати" },
    label: { control: "text", description: "Підпис кнопки" },
  },
  args: { text: "al.malovanets@gmail.com", label: "Copy email" },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
