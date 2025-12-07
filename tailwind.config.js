const plugin = require("tailwindcss/plugin");

module.exports = {
  content: [
    "./app/**/*.{html,js,jsx,ts,tsx,mdx}",
    "./components/**/*.{html,js,jsx,ts,tsx,mdx}",
    "./utils/**/*.{html,js,jsx,ts,tsx,mdx}",
    "./*.{html,js,jsx,ts,tsx,mdx}",
    "./screens/**/*.{html,js,jsx,ts,tsx,mdx}",
  ],
  presets: [require("nativewind/preset")],
  important: "html",
  safelist: [
    {
      pattern:
        /(bg|border|text|stroke|fill)-(primary|secondary|tertiary|error|success|warning|info|typography|outline|background|indicator)-(0|50|100|200|300|400|500|600|700|800|900|950|white|gray|black|error|warning|muted|success|info|light|dark|primary)/,
    },
  ],

  theme: {
    extend: {
      colors: {
        black: "#1b1b1b",
        transparent: "#00000000",
        grey: "#808080",
        primary: {
          0: "#f5faff",
          50: "#eaf4ff",
          100: "#d8eaff",
          200: "#b1d5ff",
          300: "#8bc0ff",
          400: "#5da2ff",
          500: "#007aff", // main
          600: "#006be0",
          700: "#0051ae",
          800: "#003c83",
          900: "#002d61",
          950: "#001832",
        },

        secondary: {
          0: "#fafafa",
          50: "#f5f5f5",
          100: "#e5e5e5",
          200: "#d4d4d4",
          300: "#a3a3a3",
          400: "#737373",
          500: "#525252",
          600: "#404040",
          700: "#262626",
          800: "#171717",
          900: "#0f0f0f",
          950: "#080808",
        },

        tertiary: {
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
          950: "#3b0764",
        },

        error: {
          0: "#fff5f5",
          50: "#ffe4e4",
          100: "#ffcccc",
          200: "#ff9e9e",
          300: "#ff7070",
          400: "#ff4c4c",
          500: "#ff2c2c",
          600: "#e52020",
          700: "#b81818",
          800: "#8a1212",
          900: "#5c0c0c",
          950: "#320606",
        },

        success: {
          0: "#f2fcf5",
          50: "#e3f9e9",
          100: "#c8f3d3",
          200: "#a1e8b7",
          300: "#72d99a",
          400: "#46c77f",
          500: "#22b567",
          600: "#1a9754",
          700: "#147842",
          800: "#0d592f",
          900: "#073a1d",
          950: "#041f10",
        },

        warning: {
          0: "#fff9e5",
          50: "#fff3cc",
          100: "#ffe599",
          200: "#ffd466",
          300: "#ffc233",
          400: "#ffad00",
          500: "#e69500",
          600: "#b87400",
          700: "#8a5500",
          800: "#5c3800",
          900: "#2e1c00",
          950: "#1a0f00",
        },

        info: {
          0: "#f0faff",
          50: "#e0f7ff",
          100: "#b8ecff",
          200: "#8adeff",
          300: "#57ceff",
          400: "#2abfff",
          500: "#00aeff",
          600: "#0098e0",
          700: "#0074b0",
          800: "#005580",
          900: "#003b59",
          950: "#002033",
        },

        typography: {
          0: "#ffffff",
          50: "#f4f4f5",
          100: "#e4e4e7",
          200: "#d4d4d8",
          300: "#a1a1aa",
          400: "#71717a",
          500: "#52525b",
          600: "#3f3f46",
          700: "#27272a",
          800: "#18181b",
          900: "#0f0f10",
          950: "#070708",
          white: "#FFFFFF",
          gray: "#D4D4D4",
          black: "#181718",
        },

        outline: {
          0: "#f3f4f6",
          50: "#e5e7eb",
          100: "#d1d5db",
          200: "#9ca3af",
          300: "#6b7280",
          400: "#4b5563",
          500: "#374151",
          600: "#1f2937",
          700: "#111827",
          800: "#0f172a",
          900: "#0b1320",
          950: "#080e17",
        },

        background: {
          0: "#ffffff",
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
          950: "#0a0f17",
          error: "#fff1f3",
          warning: "#fff9e6",
          muted: "#f4f4f5",
          success: "#ecfdf5",
          info: "#eff6ff",
          light: "#FBFBFB",
          dark: "#181719",
        },

        dark: {
          bg: "#1b1b1b",
          surface: "#121212",
          muted: "#1e1e1e",
          border: "#2a2a2a",
          text: "#e5e5e5",
        },

        indicator: {
          primary: "#007aff",
          info: "#00aeff",
          error: "#ff2c2c",
        },
      },
      fontFamily: {
        heading: undefined,
        body: undefined,
        mono: undefined,
        jakarta: ["var(--font-plus-jakarta-sans)"],
        roboto: ["var(--font-roboto)"],
        code: ["var(--font-source-code-pro)"],
        inter: ["var(--font-inter)"],
        "space-mono": ["var(--font-space-mono)"],
      },
      fontWeight: {
        extrablack: "950",
      },
      fontSize: {
        "2xs": "10px",
      },
      boxShadow: {
        "hard-1": "-2px 2px 8px 0px rgba(38, 38, 38, 0.20)",
        "hard-2": "0px 3px 10px 0px rgba(38, 38, 38, 0.20)",
        "hard-3": "2px 2px 8px 0px rgba(38, 38, 38, 0.20)",
        "hard-4": "0px -3px 10px 0px rgba(38, 38, 38, 0.20)",
        "hard-5": "0px 2px 10px 0px rgba(38, 38, 38, 0.10)",
        "soft-1": "0px 0px 10px rgba(38, 38, 38, 0.1)",
        "soft-2": "0px 0px 20px rgba(38, 38, 38, 0.2)",
        "soft-3": "0px 0px 30px rgba(38, 38, 38, 0.1)",
        "soft-4": "0px 0px 40px rgba(38, 38, 38, 0.1)",
      },
    },
  },

  plugins: [
    plugin(({ addUtilities }) => {
      const newUtilities = {
        ".colors": {
          black: "#1b1b1b",
        },
      };

      addUtilities(newUtilities, ["responsive", "hover"]);
    }),
  ],
};
