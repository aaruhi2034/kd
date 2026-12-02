/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // preflight off so the existing plain-CSS pages keep their look
  corePlugins: { preflight: false },
  theme: { extend: {} },
  plugins: [],
}
