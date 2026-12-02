import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", '"CC Arial Fallback"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Source Serif 4"', '"CC Georgia Fallback"', "Georgia", "Cambria", "Times New Roman", "serif"],
      },
      colors: {
        page: token("page"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
      },
    },
  },
  plugins: [],
};

export default config;
