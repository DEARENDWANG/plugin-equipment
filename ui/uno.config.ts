import { defineConfig, presetWind3, transformerCompileClass } from "unocss";

export default defineConfig({
  dark: "selector([data-theme='dark'])",
  presets: [presetWind3()],
  transformers: [transformerCompileClass()],
});
