/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './public/**/*.html'
  ],
  corePlugins: {
    preflight: false
  },
  theme: {
    extend: {
      // ─── Breakpoints ───────────────────
      screens: {
        'max-991': { max: '991px' },
        'max-767': { max: '767px' },
        'max-479': { max: '479px' },
        'min-992': { min: '992px' },
        'min-1280': { min: '1280px' },
        'min-1440': { min: '1440px' },
        'min-1920': { min: '1920px' }
      },

      // ─── Colors ──────────────────────────────────────────────────────
      colors: {
        brand: {
          primary: '#a9e702',       // lime green — accent, CTAs, highlights
          'secondary-one': '#0a0119', // deep purple — headings, dark bg, buttons
          'secondary-two': '#2b3314', // dark olive — borders dark, secondary text
          'icon-highlight': '#6a7350' // medium olive — highlight card icon bg
        },
        ink: {
          body: '#626262',          // paragraph / body text
          heading: '#0a0119',       // heading color = secondary-one
          white: '#ffffff'
        },
        surface: {
          white: '#ffffff',
          one: '#ebeee9',           // cream — card/section backgrounds
          two: '#f9faf6',           // off-white — alternate section bg
          three: '#ecf2da'          // light lime — testimonial image block bg
        },
        border: {
          DEFAULT: '#daddd1',       // beige dividers & card borders
          dark: '#5a4580'           // dark mode border
        },
        dark: {
          bg: '#221a30',            // dark mode section bg
          text: '#b1b1b1'           // dark mode body text
        }
      },

      // ─── Typography ──────────────────────────────────────────────────
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif']
      },
      fontSize: {
        hero:       ['80px',  { lineHeight: '1.1',  fontWeight: '500' }],
        h1:         ['52px',  { lineHeight: '1.3',  fontWeight: '500' }],
        h2:         ['40px',  { lineHeight: '1.2',  fontWeight: '500' }],
        h3:         ['26px',  { lineHeight: '1.3',  fontWeight: '500' }],
        h4:         ['22px',  { lineHeight: '1.4',  fontWeight: '500' }],
        body:       ['20px',  { lineHeight: '1.4',  fontWeight: '400' }],
        sm:         ['16px',  { lineHeight: '1.5',  fontWeight: '400' }],
        label:      ['14px',  { lineHeight: '1',    fontWeight: '500' }],
        nav:        ['18px',  { lineHeight: '1' }],
        badge:      ['14px',  { lineHeight: '1',    fontWeight: '500' }],
        stat:       ['22px',  { lineHeight: '1.3',  fontWeight: '500' }],
        'card-num': ['24px',  { lineHeight: '1',    fontWeight: '500' }],
        price:        ['36px',  { lineHeight: '1.2',  fontWeight: '500' }],
        'price-lg':   ['45px',  { lineHeight: '1.2',  fontWeight: '500' }],
        'marquee':    ['100px', { lineHeight: '0.8',  fontWeight: '500' }],
        'marquee-lg': ['120px', { lineHeight: '0.8',  fontWeight: '500' }],
        'marquee-sm': ['80px',  { lineHeight: '0.8',  fontWeight: '500' }],
        'marquee-xs': ['60px',  { lineHeight: '0.8',  fontWeight: '500' }]
      },

      // ─── Spacing ─────────────────────────────────────────────────────
      spacing: {
        '2': '2px',
        '4': '4px',
        '5': '5px',
        '6': '6px',
        '8': '8px',
        '10': '10px',
        '12': '12px',
        '14': '14px',
        '15': '15px',
        '16': '16px',
        '18': '18px',
        '20': '20px',
        '24': '24px',
        '25': '25px',
        '28': '28px',
        '30': '30px',
        '32': '32px',
        '35': '35px',
        '36': '36px',
        '40': '40px',
        '42': '42px',
        '48': '48px',
        '44': '44px',
        '45': '45px',
        '50': '50px',
        '55': '55px',
        '60': '60px',   // section-gap--extra-small
        '64': '64px',
        '70': '70px',
        '72': '72px',
        '75': '75px',
        '80': '80px',   // section-gap--small
        '90': '90px',
        '100': '100px', // section-gap--normal
        '110': '110px',
        '115': '115px',
        '120': '120px',
        '130': '130px', // section-gap--large
        '140': '140px',
        '150': '150px',
        '160': '160px',
        '178': '178px',
        '180': '180px',
        '195': '195px',
        '200': '200px',
        '220': '220px',
        '222': '222px',
        '230': '230px',
        '240': '240px',
        '250': '250px',
        '252': '252px',
        '260': '260px',
        '270': '270px',
        '280': '280px',
        '300': '300px',
        '320': '320px',
        '350': '350px',
        '360': '360px',
        '400': '400px',
        '420': '420px',
        '450': '450px',
        '465': '465px',
        '480': '480px',
        '500': '500px',
        '510': '510px',
        '600': '600px'
      },

      // ─── Border Radius ───────────────────────────────────────────────
      borderRadius: {
        '2':    '2px',
        '4':    '4px',
        '8':    '8px',   // cards
        '10':   '10px',
        '16':   '16px',  // large cards / sections
        '50':   '50px',  // buttons
        '100':  '100px', // pill / full round
        full:   '50%'    // circles / avatars
      },

      // ─── Box Shadows ─────────────────────────────────────────────────
      boxShadow: {
        xs:     '0 2px 6px #1018280f, 0 2px 4px #1018280a',
        sm:     '0 4px 8px #10182873, inset 0 16px 24px #ffffff80',
        md:     '0 8px 60px #2222220f',
        lg:     '0 40px 80px #00000014, 0 20px 40px #00000014',
        nav:    '0 16px 24px #2b331433, inset 0 0 24px #ffffff80',
        card:   '0 4px 30px #0000001a',
        focus:  '0 0 3px 1px #3898ec'
      },

      // ─── Section Gap Utilities ───────────────────────────────────────
      // Used as py-section-normal, py-section-large etc.
      // Defined above in spacing — use pt-100 / pb-100 etc.

      // ─── Max Widths ──────────────────────────────────────────────────
      maxWidth: {
        page:       '1170px', // outer page wrapper
        container:  '960px',  // inner content container (matching .main-container)
        '172':      '172px',
        '200':      '200px',
        '230':      '230px',
        '270':      '270px',
        '430':      '430px',
        '480':      '480px',
        '550':      '550px',
        '600':      '600px',
        '690':      '690px',
        '700':      '700px',
        '720':      '720px',
        '800':      '800px',
        '850':      '850px',
        '950':      '950px',
        '1000':     '1000px',
        '1150':     '1150px',
        hero:       '640px',  // hero text width
        'nav':      '1140px'
      },

      // ─── Grid Template Columns ───────────────────────────────────────
      gridTemplateColumns: {
        'hero':        '1fr 1.25fr',  // content : images (base / ≤1280px)
        'hero-lg':     '1fr 1.1fr',   // content : images (≥1280px)
        'about-intro': '1fr 1.5fr',   // about page upper: image : inner
        'fun-fact':         '1.5fr 1fr',   // fun-fact section: left block : right block
        'advanced-feat':    '1.1fr 1fr',   // advanced features: content : image
        'advanced-feat-rev':'1fr 1.1fr',   // advanced features reversed: image : content
      },

      // ─── Background Images / Gradients ───────────────────────────────
      backgroundImage: {
        'fade-down':        'linear-gradient(180deg, #ffffff, transparent)',
        'fade-up':          'linear-gradient(0deg, #ffffff, transparent)',
        'dark-overlay':     'linear-gradient(129deg, #fff3 10%, #ffffff1a 85%)',
        'primary-glow':     'linear-gradient(135deg, #a9e702 0%, #2b3314 100%)',
        'marquee-overlay':  'linear-gradient(90deg, #ffffff, transparent 52%, #ffffff)'
      },

      // ─── Z-Index ─────────────────────────────────────────────────────
      zIndex: {
        '1000': '1000',
        '999':  '999',
        '100':  '100'
      },

      // ─── Transitions ─────────────────────────────────────────────────
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
        '600': '600ms'
      }
    }
  },
  plugins: []
};
