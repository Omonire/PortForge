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
        // Vercel-system tokens (inspo: Vercel's own UI language)
        base: "#000000",
        panel: "#0A0A0A",
        panel2: "#111111",
        vline: "#262626",
        vgray: "#A1A1A1",
        vgray2: "#EDEDED",
        vblue: "#0070F3",
        vcyan: "#50E3C2",
        vpink: "#F81CE5",
        vyellow: "#FFD60A",
      },
      fontFamily: {
        sans: ["Geist Sans", "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["Geist Mono", "JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
