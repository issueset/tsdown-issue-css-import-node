// @ts-check

import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/style.css"],
  outDir: "dist/tsdown",
  dts: true,
  css: {
    transformer: "lightningcss",
  }
});
