import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0D",
        graphite: "#17171B",
        chrome: "#C7CBD1",
        ember: "#E4483A",
        amber: {
          DEFAULT: "#F2A65A",
          dim: "#8A5A2E",
        },
        led: "#7FE7D9",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      letterSpacing: {
        hud: "0.28em",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at center, rgba(242,166,90,0.15) 0%, rgba(10,10,13,0) 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
