import "../src/tokens.css";
import type { Preview } from "@storybook/vue3";

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Global theme",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", icon: "sun", title: "Light" },
          { value: "dark", icon: "moon", title: "Dark" },
        ],
        showName: true,
      },
    },
  },
  decorators: [
    (story, context) => ({
      components: { story },
      setup() {
        const theme = context.globals.theme ?? "light";
        document.documentElement.setAttribute("data-theme", theme);
      },
      template: `
        <div style="
          padding: 24px;
          background: var(--bg);
          color: var(--fg);
          transition: background 0.2s, color 0.2s;
        ">
          <story />
        </div>
      `,
    }),
  ],
  parameters: {
    backgrounds: { disable: true },
  },
};

export default preview;
