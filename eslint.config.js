// eslint.config.js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 2020, // Allows parsing of modern ECMAScript features
        sourceType: "module", // Allows use of imports
      },
    },
    rules: {
      semi: ["error", "always"],
      "space-before-function-paren": [
        "off",
        { anonymous: "always", named: "always" },
      ],
      camelcase: "off",
      "no-return-assign": "off",
      quotes: ["error", "single"],
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-namespace": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },
];
