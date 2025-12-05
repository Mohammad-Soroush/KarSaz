import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
/** @type {import('tailwindcss').Config} */
// https://vite.dev/config/
export default defineConfig({
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'persian-blue': '#1E3A8A',
        'warm-gold': '#D97706',
        'sage-green': '#059669',
        'warm-gray': '#6B7280',
        'soft-cream': '#FEFBF3',
      },
    },
  },
  plugins: [react(),
    tailwindcss(),
  ],
})
