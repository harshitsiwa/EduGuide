/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#080C14",
          darker: "#04060A",
          slate: "#0F172A",
          slateLight: "#1E293B",
          blue: "#3B82F6",
          purple: "#6366F1",
          indigo: "#4F46E5",
          cyan: "#06B6D4",
          pink: "#D946EF",
          glow: "rgba(99, 102, 241, 0.15)",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Outfit", "sans-serif"],
      },
      animation: {
        'blob': "blob 10s infinite",
        'blob-reverse': "blobReverse 12s infinite",
        'pulse-glow': "pulseGlow 3s infinite",
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        blob: {
          "0%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1)",
          },
          "66%": {
            transform: "translate(-30px, 20px) scale(0.9)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
        },
        blobReverse: {
          "0%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(-30px, 40px) scale(0.9)",
          },
          "66%": {
            transform: "translate(20px, -20px) scale(1.15)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
        },
        pulseGlow: {
          "0%, 100%": {
            opacity: 0.5,
            transform: "scale(1)",
          },
          "50%": {
            opacity: 0.8,
            transform: "scale(1.03)",
          }
        }
      }
    },
  },
  plugins: [],
}
