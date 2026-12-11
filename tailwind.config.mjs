import colors from 'tailwindcss/colors';
import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';

/** Astro’s brand gray scale, originally from `@astrojs/site-kit`. */
const astroGray = {
  100: '#F2F6FA',
  200: '#BFC1C9',
  300: '#858B98',
  400: '#545864',
  500: '#343841',
  600: '#23262D',
  700: '#17191E',
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      screens: {
        xs: '320px',
      },
      boxShadow: {
        md: '0px 5px 2px rgba(24, 24, 27, 0.03), 0px 3px 2px rgba(24, 24, 27, 0.1), 0px 1px 1px rgba(24, 24, 27, 0.17), 0px 0px 1px rgba(24, 24, 27, 0.2), 0px 0px 0px rgba(24, 24, 27, 0.2);',
        lg: '0px 25px 7px rgba(24, 24, 27, 0.01), 0px 16px 6px rgba(24, 24, 27, 0.04), 0px 9px 5px rgba(24, 24, 27, 0.15), 0px 4px 4px rgba(24, 24, 27, 0.26), 0px 1px 2px rgba(24, 24, 27, 0.29), 0px 0px 0px rgba(24, 24, 27, 0.3);',
      },
      colors: {
        black: astroGray[700],
        neutral: astroGray,
        accent: colors.fuchsia,
        'astro-pink-light': '#E8C4F9',
        bronze: '#FF9E58',
        silver: '#BFC1C9',
        gold: '#FFCA58',
      },
      backgroundImage: {
        'blue-purple-gradient': 'linear-gradient(83.21deg, #3245FF 0%, #B845ED 100%)',
        'blue-green-gradient': 'linear-gradient(247.23deg, #4AF2C8 0%, #2F4CB3 100%)',
        'red-pink-gradient': 'linear-gradient(66.77deg, #D83333 0%, #F041FF 100%)',
      },
      fontFamily: {
        sans: ['InterVariable', ...defaultTheme.fontFamily.sans],
        mono: ['"MD IO 0.5"', 'md-io-fallback', 'monospace'],
        obviously: ['Obviously', 'obviously-regular-fallback', 'sans-serif'],
        'obviously-wide': ['"Obviously Wide", "obviously-wide-fallback", "sans-serif"'],
      },
    },
  },
  corePlugins: {
    container: false,
  },
  plugins: [
    // Adds `fluid-cols-*`, `fluid-cols-fit`, and `fluid-cols-fill` utilities.
    plugin(({ addUtilities, matchUtilities, theme }) => {
      matchUtilities(
        {
          'fluid-cols': (value) => ({
            gridTemplateColumns: `repeat(var(--fluid-cols-repeat, auto-fill), minmax(${value}, 1fr))`,
          }),
        },
        { values: theme('width') },
      );
      addUtilities({
        '.fluid-cols-fit': { '--fluid-cols-repeat': 'auto-fit' },
        '.fluid-cols-fill': { '--fluid-cols-repeat': 'auto-fill' },
      });
    }),
  ],
};
