import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["**/dist/", "**/pkg/", "**/.astro/", "target/", "tmp/", "scripts/check-source-lines*.mjs"]),
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.mts"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
);
