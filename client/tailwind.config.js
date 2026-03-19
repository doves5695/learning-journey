/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        desktop: "1240px",
        "desktop-1/2": "620px",
      },
    },
  },
  plugins: [],
}
