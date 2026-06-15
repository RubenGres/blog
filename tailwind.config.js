module.exports = {
  content: [
    './src/**/*.njk',
    './src/**/*.svg',
    './src/assets/js/*.js'
  ],
  screens: {
    sm: '576px',
    md: '768px',
    lg: '1024px',
    xl: '1280px'
  },
  theme: {
    extend: {
      colors: {
        night: '#0a0a12',
        deep: '#07070d',
        card: '#14141f',
        'card-2': '#1c1c2a',
        ink: '#e8e8f0',
        muted: '#a8a8b8',
        dim: '#70707f',
        line: '#2a2a3a',
        accent: '#efb6df',
        link: '#c9d4ff',
        sitename: '#ffd0ec'
      },
      typography: () => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': '#cdced9',
            '--tw-prose-headings': '#e8e8f0',
            '--tw-prose-lead': '#a8a8b8',
            '--tw-prose-links': '#c9d4ff',
            '--tw-prose-bold': '#e8e8f0',
            '--tw-prose-counters': '#a8a8b8',
            '--tw-prose-bullets': '#70707f',
            '--tw-prose-hr': '#2a2a3a',
            '--tw-prose-quotes': '#a8a8b8',
            '--tw-prose-quote-borders': '#2a2a3a',
            '--tw-prose-captions': '#70707f',
            '--tw-prose-code': '#e8e8f0',
            '--tw-prose-pre-code': '#e8e8f0',
            '--tw-prose-pre-bg': '#1c1c2a',
            '--tw-prose-th-borders': '#2a2a3a',
            '--tw-prose-td-borders': '#2a2a3a',
            'a': {
              textDecoration: 'none',
              borderBottom: '1px solid rgba(201, 212, 255, 0.35)',
              transition: 'color 0.2s ease, border-color 0.2s ease'
            },
            'a:hover': {
              color: '#efb6df',
              borderBottomColor: '#efb6df'
            },
            'blockquote': {
              fontWeight: 'normal',
              fontStyle: 'normal',
              color: '#a8a8b8'
            },
            'blockquote p:first-of-type::before': {
              content: ''
            },
            'blockquote p:last-of-type::after': {
              content: ''
            },
            'code::before': {
              content: ''
            },
            'code::after': {
              content: ''
            },
            'code': {
              backgroundColor: '#1c1c2a',
              padding: '0.15em 0.35em',
              borderRadius: '0.25rem',
              fontWeight: '400'
            }
          }
        }
      })
    },
  },
  plugins: [
    require('@tailwindcss/typography')
  ]
};
