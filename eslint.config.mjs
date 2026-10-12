import next from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "next-env.d.ts",
      "**/*.tsbuildinfo",
      "pnpm-lock.yaml",
      "public/**",
    ],
  },
  ...next,
];

export default eslintConfig;
