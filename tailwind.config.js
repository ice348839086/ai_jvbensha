/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Noto Serif SC"', 'serif'],
        display: ['"Cinzel"', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        // Custom color palette extensions if needed
        amber: {
          50: '#fffbeb',
          // ... defaults are usually fine, but we rely heavily on amber-500
        }
      }
    },
  },
  plugins: [],
}
