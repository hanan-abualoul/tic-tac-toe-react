/** @type {import('tailwindcss').Config} */
export const content = ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"];
export const theme = {
  extend: {
    screens: {
      "max-425": { max: "425px" },
    },
  },
};
export const plugins = [];
