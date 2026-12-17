import type { Meta, StoryObj } from '@storybook/vue3'
import BDSButton from './BDSButton.vue'

const meta: Meta<typeof BDSButton> = {
  title:     'BDS/Button',
  component: BDSButton,
  argTypes: {
    variant:  { control: 'select', options: ['default', 'primary', 'ghost', 'cta'] },
    size:     { control: 'select', options: ['sm', 'md', 'lg'] },
    onClick:  { action: 'click' },
  },
}

export default meta
type Story = StoryObj<typeof BDSButton>

export const Default: Story = {
  args: { label: 'View work' },
}

export const Primary: Story = {
  args: { label: 'Download CV', variant: 'primary' },
}

export const Ghost: Story = {
  args: { label: 'Get in touch', variant: 'ghost' },
}

export const CTA: Story = {
  args: { label: 'See project', variant: 'cta' },
}

export const Sizes: Story = {
  render: () => ({
    components: { BDSButton },
    template: `
      <div style="display:flex;align-items:center;gap:var(--bernardo-ds-size-md);flex-wrap:wrap;">
        <BDSButton label="Small"  size="sm" />
        <BDSButton label="Medium" size="md" />
        <BDSButton label="Large"  size="lg" />
      </div>
    `,
  }),
}

export const Disabled: Story = {
  args: { label: 'Unavailable', disabled: true },
}

export const AsLink: Story = {
  args: { label: 'Open GitHub', href: 'https://github.com', variant: 'primary' },
}

export const PrimaryWithGhost: Story = {
  render: () => ({
    components: { BDSButton },
    template: `
      <div style="display:flex;gap:var(--bernardo-ds-size-md);flex-wrap:wrap;">
        <BDSButton label="Download CV"  variant="primary" />
        <BDSButton label="Get in touch" variant="ghost"   />
      </div>
    `,
  }),
}