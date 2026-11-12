/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-conic": "conic-gradient(var(--conic-position, from 180deg at 50% 50%), var(--tw-gradient-stops))",
      },
      colors: {
        // Fintech Core Palette (Phase 3 Spec)
        fintech: {
          primary: "#009CDE",
          deep: "#003087",
          sky: "#60CDFF",
          pale: "#EAF8FF",
          white: "#FFFFFF",
          text: {
            primary: "#111111",
            secondary: "#545D68",
            muted: "#767676",
          },
          bg: {
            light: "#F5F7FA",
            soft: "#EBEFF5",
          },
          border: {
            DEFAULT: "#D9E2EC",
            subtle: "#EBEFF5",
          },
          status: {
            success: "#108043",
            warning: "#F5A623",
            error: "#D20000",
          },
        },
        // Existing WP color mappings for backwards compatibility
        wp: {
          blue: {
            primary: "#009CDE",
            deep: "#003087",
            secondary: "#0070E0",
            soft: "#EAF8FF",
            hover: "#003087",
          },
          white: "#FFFFFF",
          black: "#111111",
          surface: {
            light: "#FFFFFF",
            soft: "#F5F7FA",
            muted: "#EBEFF5",
          },
          text: {
            onBlue: "#FFFFFF",
            onLight: "#111111",
            secondaryLight: "#545D68",
            secondaryDark: "#E2EAF4",
          },
          border: {
            light: "#D9E2EC",
            subtle: "#EBEFF5",
          },
        },
        primary: "#009CDE",
        royal: {
          DEFAULT: "#009CDE",
          card: "#003087",
          dark: "#00205B",
          subtle: "#EAF8FF",
        },
        navy: {
          deep: "#003087",
          dark: "#111111",
        },
        // Warm Editorial Palette (Hero Redesign Spec)
        warm: {
          ivory: "#F5F0E8",
          cream: "#F9F6F0",
          border: "#E4DDD2",
          text: {
            primary: "#24211D",
            secondary: "#625D55",
          },
        },
      },
      fontFamily: {
        sans: ['"Manrope"', '"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        editorial: ['"Instrument Serif"', '"DM Serif Display"', '"Playfair Display"', 'serif'],
        headline: ['"Instrument Serif"', '"DM Serif Display"', '"Playfair Display"', 'serif'],
        serif: ['"Times New Roman"', 'Times', '"Playfair Display"', '"Prata"', 'Georgia', 'Cambria', 'serif'],
        logo: ['"Times New Roman"', 'Times', '"Playfair Display"', '"Prata"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0, 48, 135, 0.06)",
        hover: "0 14px 40px rgba(0, 48, 135, 0.10)",
        card: "0 4px 20px rgba(0, 48, 135, 0.05)",
      },
      borderRadius: {
        pill: "9999px",
        card: "20px",
      },
    },
  },
  plugins: [],
}
