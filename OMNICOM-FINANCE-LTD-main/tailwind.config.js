/** @type {import('tailwindcss').Config} */
const {nextui} = require("@nextui-org/react");
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      keyframes: {
        bounce: {
          '0%, 100%': { transform: 'translateY(36px)' },
          '50%': { transform: 'translateY(46px)' },
        },
        bounce2: {
          '0%, 100%': { transform: 'translateY(46px)' },
          '50%': { transform: 'translateY(56px)' },
        },
        umbral: {
          '0%': { stopColor: '#d3a5102e' },
          '50%': { stopColor: 'rgba(211, 165, 16, 0.519)' },
          '100%': { stopColor: '#d3a5102e' },
        },
        particles: {
          '0%, 100%': { transform: 'translateY(16px)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        btn: {
          background: "hsl(var(--btn-background))",
          "background-hover": "hsl(var(--btn-background-hover))",
        },
      },
      backgroundImage: {
        'bg-1': "url(/images/bg.png)",
        'bg-2': "url(/images/govuk.png)",
      },
    },
  },
  darkMode: "class",
  plugins: [require("tailwindcss-animate"), nextui()],
};
