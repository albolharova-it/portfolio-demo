import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import catalog from "@/assets/cases/lasunka/image-1.jpg";
import { LaptopScreen } from "./LaptopScreen";

const meta = {
  title: "Components/LaptopScreen",
  component: LaptopScreen,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Ноутбук, на екрані якого — уся сторінка сайту у вигляді високого скріна. Екран прокручується: колесом миші, свайпом або стрілками, коли він у фокусі.

**Параметри.**
- \`src\` — високий скрін сторінки (імпорт із \`assets/\`).
- \`alt\` — що показано на екрані; він же назва прокручуваної області для скрінрідерів.

**Стани.** default: рамка \`ink\`, тло \`surface\`, екран \`canvas\`. focus: контур \`accent\` навколо екрана (його можна прокручувати стрілками). hover, disabled: не потрібні — компонент не кнопка й не посилання.

**Токени.** \`surface\`, \`ink\`, \`line\`, \`canvas\`, \`accent\`, \`rounded-card\`, \`rounded-control\`, \`aspect-cover\`; відступи \`p-2\`, \`p-4\`, \`p-8\`, \`h-3\`.

**Коли використовувати.** Для кейсів, де видно всю довгу сторінку сайту. Для звичайних картинок бери \`aspect-cover\` із \`next/image\`.

**Як брати в код.**
\`\`\`tsx
import { LaptopScreen } from "@/components/LaptopScreen";
import page from "@/assets/cases/lasunka/image-1.jpg";

<LaptopScreen src={page} alt="Сторінка каталогу Lasunka" />
\`\`\`
`,
      },
    },
  },
  args: { src: catalog, alt: "Сторінка каталогу Lasunka, яку можна прокрутити" },
} satisfies Meta<typeof LaptopScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
