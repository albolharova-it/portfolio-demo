import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ComponentType } from "react";
import { TextArea } from "./TextArea";

type Args = {
  label: string;
  placeholder: string;
  defaultValue: string;
  hint: string;
  maxChars: number;
  error: boolean;
  errorText: string;
  disabled: boolean;
  disabledReason: string;
};

const meta = {
  title: "Components/TextArea",
  // Controls drive flat args; render maps them onto the component's props.
  component: TextArea as unknown as ComponentType<Args>,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Багаторядкове поле форми з підписом, підказкою, повідомленням про помилку і лічильником символів.

**Параметри.**
- \`label\` — підпис над полем (обовʼязковий).
- \`hint\` — підказка під полем; ховається, коли є помилка.
- \`error\` — текст помилки; якщо є, поле в стані помилки.
- \`maxChars\` — ліміт символів; під полем праворуч лічильник «0 / 1000». Ліміт мʼякий: можна ввести більше, тоді лічильник червоний, а помилку показує форма.
- \`disabled\` + \`disabledReason\` — вимкнене поле і текст-пояснення під ним (обовʼязковий).
- Решта — звичайні атрибути \`<textarea>\`: \`name\`, \`rows\` (типово 5), \`placeholder\`, \`value\`/\`defaultValue\`, \`onChange\`…

**Стани.** Ті самі, що в \`TextField\`: default (\`surface\`, межа \`ink-muted\`), hover (межа \`accent\`), focus (межа й контур \`accent\`), disabled (\`canvas\`, \`ink-muted\`, пояснення), помилка (межа, іконка й текст \`danger\`, \`aria-invalid\`). Лічильник понад ліміт — \`danger\`.

**Токени.** \`surface\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`accent\`, \`danger\`, \`rounded-card\`, \`text-body\`, \`text-caption\`; відступи \`px-4\`, \`py-3\`, \`gap-2\`, \`gap-4\`.

**Коли використовувати.** Довгий текст: повідомлення, опис задачі. Для короткої відповіді — \`TextField\`.

**Як брати в код.**
\`\`\`tsx
import { TextArea } from "@/components/TextArea";

<TextArea label="Message" name="message" maxChars={1000} hint="What do you need: a website, an app, a redesign?" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text", description: "Значення поля (стан «заповнене»)" },
    hint: { control: "text" },
    maxChars: { control: "number", description: "Ліміт символів для лічильника" },
    error: { control: "boolean", description: "Стан помилки" },
    errorText: { control: "text", description: "Текст помилки" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    label: "Message",
    placeholder: "",
    defaultValue: "",
    hint: "What do you need: a website, an app, a redesign?",
    maxChars: 1000,
    error: false,
    errorText: "Write a few words about your project",
    disabled: false,
    disabledReason: "The contact form opens after launch.",
  },
  render: ({ label, placeholder, defaultValue, hint, maxChars, error, errorText, disabled, disabledReason }) => (
    <div className="max-w-md">
      {disabled ? (
        <TextArea
          key={defaultValue}
          label={label}
          placeholder={placeholder}
          defaultValue={defaultValue}
          hint={hint}
          maxChars={maxChars}
          error={error ? errorText : undefined}
          disabled
          disabledReason={disabledReason}
        />
      ) : (
        <TextArea
          key={defaultValue}
          label={label}
          placeholder={placeholder}
          defaultValue={defaultValue}
          hint={hint}
          maxChars={maxChars}
          error={error ? errorText : undefined}
        />
      )}
    </div>
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OverLimit: Story = {
  args: { defaultValue: "a".repeat(1012), error: true, errorText: "Keep it under 1000 characters" },
};
