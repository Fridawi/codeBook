export default {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        gray: {
          750: "rgb(39, 51, 67)", // ✅ الآن تقدر تستخدم gray-750
        },
      },
    },
  },
  plugins: [],
};
