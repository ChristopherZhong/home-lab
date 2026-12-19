import { defineConfig } from "lint-staged/config";

export default defineConfig({
  "*.{mjs,js,jsx,mts,ts,tsx}": "prettier --write",
  "*.md": ["markdownlint-cli2 --fix", "prettier --write"],
  "*.json": "prettier --write",
  "*.{yaml,yml}": "prettier --write",
});
