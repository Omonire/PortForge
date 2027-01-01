import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1769E0",
        deep: "#104DA8",
        sky: "#EAF3FF",
        canvas: "#F5F8FC",
        ink: "#14243A",
        muted: "#62738A",
        line: "#DCE5F0",
        success: "#159B72",
        night: "#0B1220",
        night2: "#0F1B30",
        ice: "#7FB0FF",
      },
      fontFamily: {
        sans: ["Archivo", "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
