import "../src/tokens.css";
import type { Preview } from "@storybook/vue3";
import theme from "./theme";

const preview: Preview = {
  initialGlobals: { theme: "light" },
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", icon: "sun", title: "Light" },
          { value: "dark", icon: "moon", title: "Dark" },
        ],
      },
    },
  },
  decorators: [
    (story, { globals }) => {
      // Runs on every render, so the toolbar can switch the theme.
      document.documentElement.dataset.theme = globals.theme;
      return {
        components: { story },
        template: `<div style="padding: var(--bernardo-ds-size-xl); background: var(--bernardo-ds-bg); color: var(--bernardo-ds-fg)"><story /></div>`,
      };
    },
  ],
  parameters: {
    layout: "fullscreen",
    options: { storySort: { order: ["Introduction", "BDS"] } },
    backgrounds: { disable: true },
    docs: { theme },
  },
};

export default preview;
