/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",   // Next.js pages folder
    "./components/**/*.{js,ts,jsx,tsx}", // Components folder
    "./app/**/*.{js,ts,jsx,tsx}"       // Agar app directory use ho rahi hai
  ],
  theme: {
    extend: {
      container: {
        center: true,          // Container ko center me rakhe
        padding: '1rem',       // Har side ka default padding
        screens: {
          xs: "100%",    // Extra small devices (below 640px)
          sm: "85%",     // Small devices (mobile)
          md: "75%",     // Medium devices (tablet)
          lg: "75%",     // Large devices (small laptop)
          xl: "70%",     // Extra large (desktop/laptop)
          '2xl': "65%",  // Big screens (larger monitors)
          '3xl': "60%",  // Ultra-wide or 4K displays
        }
      },
      
    },
  },
  plugins: [],
}
