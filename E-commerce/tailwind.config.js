/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
       backgroundColor: {
        mainBackground: "var(--mainBackground)",
        primaryBackGround: "var(--primaryColor)",
        lightBabyBlue: "var(--lightBabyBlue)",
        cardBackGround: "var(--cardBackGround)",
        darkBlue:"var(--darkBlue)"
      },
      colors: {
        primaryColor: "var(--primaryColor)",
        green: "var(--green)",
        text: "var(--text)",
        heading: "var(--heading)",
        
      },
      borderColor: {
        border: "var(--border)",
        primaryBorderColor:"var(--primaryColor)"
      },

    },
  },
  plugins: [],
}

