import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  dts: true,
  entry: [
    "src/index.ts",
    "src/index.v4.ts",
    "src/utils.types.ts",
    "src/utils.types.v4.ts",
    "src/zodios.types.ts",
    "src/zodios.types.v4.ts",
  ],
  outDir: "lib",
  format: ["cjs", "esm"],
  minify: true,
  treeshake: true,
  tsconfig: "tsconfig.build.json",
  splitting: true,
  sourcemap: false,
});
