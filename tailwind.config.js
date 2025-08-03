/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'custom-color': '#D39A81', 
        'custom-colordark': '#AF826C' 
      },
      fontFamily: {
        // Making Poppins the default sans-serif font
        sans: ['Poppins', 'sans-serif', 'Lora','Ubuntu','Libertinus Sans','Playwrite AU QLD', ],
      },
    },
  },
  plugins: [],
};
