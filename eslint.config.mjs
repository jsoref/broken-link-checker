import { defineConfig } from "eslint/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default defineConfig([{
    files: ["./lib/**/*.js", "./test/**/*.js"],
    extends: compat.extends("./scripts/eslintrc.esm.js"),
}, {
    files: ["./scripts/**/*.js"],
    extends: compat.extends("./scripts/eslintrc.cjs.js"),
}]);