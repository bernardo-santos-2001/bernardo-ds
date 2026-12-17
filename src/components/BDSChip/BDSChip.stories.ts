import type { Meta, StoryObj } from "@storybook/vue3";
import BDSChip from "./BDSChip.vue";

const meta: Meta<typeof BDSChip> = {
  title: "BDS/Chip",
  component: BDSChip,
  argTypes: {
    variant: { control: "select", options: ["default", "accent"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof BDSChip>;

export const Default: Story = {
  args: { label: "Vue 3" },
};

export const Accent: Story = {
  args: { label: "Vue 3", variant: "accent" },
};

export const Sizes: Story = {
  render: () => ({
    components: { BDSChip },
    template: `
      <div style="display:flex;align-items:center;gap:var(--bernardo-ds-size-sm);">
        <BDSChip label="Small"  size="sm" />
        <BDSChip label="Medium" size="md" />
        <BDSChip label="Large"  size="lg" />
      </div>
    `,
  }),
};

export const SkillsList: Story = {
  render: () => ({
    components: { BDSChip },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:var(--bernardo-ds-size-sm);">
        <BDSChip label="Vue 3"      variant="accent" />
        <BDSChip label="TypeScript" />
        <BDSChip label="Figma"      />
        <BDSChip label="Node.js"    />
        <BDSChip label="Vite"       />
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  ...SkillsList,
  globals: { theme: "dark" },
};
