/** Tailwind CSS configuration for Astro portfolio */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Demoscene world: deep space, starlight ink, demo-accent duo.
        void: '#05060d',
        star: '#e8ecf4',
        metal: '#8f9bb3',
        cyan: '#7df0d4',
        gold: '#f5d76e',
      },
      fontFamily: {
        display: ['Anton', 'Arial Narrow', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
