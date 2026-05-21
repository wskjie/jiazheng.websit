import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#ffffff",
        soft: "#f4fbf8",
        "soft-2": "#eef7f4",
        text: "#17332e",
        muted: "#657c76",
        line: "#dcebe7",
        teal: {
          DEFAULT: "#0a8f7a",
          dark: "#087061",
          light: "#36c09d"
        },
        mint: "#dff5ee",
        coral: {
          DEFAULT: "#ff6f61",
          dark: "#e75649"
        },
        yellow: "#ffd166"
      },
      boxShadow: {
        service: "0 18px 45px rgba(13, 94, 80, 0.13)",
        soft: "0 10px 24px rgba(15, 97, 83, 0.08)",
        coral: "0 14px 28px rgba(255, 111, 97, 0.25)",
        teal: "0 12px 24px rgba(10, 143, 122, 0.2)"
      },
      maxWidth: {
        site: "1180px"
      },
      fontFamily: {
        sans: [
          "Microsoft YaHei",
          "PingFang SC",
          "Noto Sans CJK SC",
          "Arial",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
