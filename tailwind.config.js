/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0f1a',
          800: '#111827',
          700: '#1a2235',
          600: '#2d3e52',
          500: '#3d4f66',
        },
        cyan: {
          400: '#06d6d6',
          500: '#00bcd4',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
        },
        blue: {
          400: '#60a5fa',
          500: '#3b82f6',
        },
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #0a0f1a 0%, #111827 100%)',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(6, 214, 214, 0.3)',
        'glow-amber': '0 0 20px rgba(251, 191, 36, 0.3)',
        'glow-emerald': '0 0 20px rgba(52, 211, 153, 0.3)',
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
