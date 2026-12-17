import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [vue(), dts({ tsconfigPath: "./tsconfig.app.json", entryRoot: "src", exclude: ["src/**/*.stories.ts", "src/**/*.test.ts"] })],
  test: { environment: "happy-dom" },
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "BernardoDS",
      fileName: "bernardo-ds",
      cssFileName: "style",
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: { vue: "Vue" },
      },
    },
  },
});
