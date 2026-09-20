/** LIONS INTELLIGENCE — preset tailwind oficial · v2.1 · padrao 360
 *  uso em projeto next/react:
 *    module.exports = { presets: [require('./lions-design-system/tokens/tailwind.lions.js')], content: [...] }
 *  ouro aposentado nao entra. pele atendeaioh e tekhelet sao CSS (data-tema), nao este preset.
 *  @type {import('tailwindcss').Config}
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        blue: {
          50: '#F0F4FF', 100: '#DBE6FF', 200: '#B8CDFF', 300: '#85A9FF', 400: '#2969FF',
          500: '#0038B8', 600: '#002F9E', 700: '#002885', 800: '#00206B', 900: '#001852',
          DEFAULT: '#0038B8',
        },
        green: {
          50: '#F0FDF4', 100: '#DCFCE7', 200: '#BBF7D0', 300: '#86EFAC', 400: '#4ADE80',
          500: '#25D366', 600: '#1FAE54', 700: '#128C7E', 800: '#166534', 900: '#14532D',
          DEFAULT: '#25D366',
        },
        yellow: {
          50: '#FEFCE8', 100: '#FEF9C3', 200: '#FEF08A', 300: '#FDE047', 400: '#FACC15',
          500: '#F5C518', 600: '#CA8A04', 700: '#A16207', 800: '#854D0E', 900: '#713F12',
          DEFAULT: '#F5C518',
        },
        ink: {
          50: '#F8F9FA', 100: '#F1F3F4', 200: '#E2E4E7', 300: '#C8CCD0', 400: '#9CA1A6',
          500: '#6B7280', 600: '#4B5359', 700: '#2A3138', 800: '#1F252B', 900: '#161B20',
          950: '#0F1419', DEFAULT: '#0F1419',
        },
        paper: { DEFAULT: '#F7F5F0', soft: '#EFEBE0', line: '#E5E1D8' },
        navy:  { 500: '#1A2638', 700: '#0F1828' },
        danger: { DEFAULT: '#DC2626' },
        primary: {
          DEFAULT: '#0038B8',
          hover: '#002F9E',
          soft: '#F0F4FF',
        },
        bg: { DEFAULT: '#FFFFFF', soft: '#F7F5F0', card: '#FFFFFF', inverse: '#0F1419' },
        success: { DEFAULT: '#25D366' },
      },
      fontFamily: {
        display: ['Poppins', 'Inter Tight', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono:    ['JetBrains Mono', 'SF Mono', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-1': ['clamp(40px, 6.2vw, 76px)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-2': ['clamp(32px, 4.5vw, 56px)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-3': ['clamp(22px, 2.5vw, 30px)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'lead':    ['19px', { lineHeight: '1.55', fontWeight: '400' }],
        'caption': ['13px', { lineHeight: '1.4',  fontWeight: '500' }],
        'micro':   ['11px', { lineHeight: '1.2',  fontWeight: '600', letterSpacing: '0.08em' }],
      },
      borderRadius: { sm: '4px', md: '8px', lg: '12px', xl: '20px', '2xl': '24px', pill: '9999px' },
      boxShadow: {
        sm:    '0 1px 2px rgba(15, 20, 25, 0.04)',
        md:    '0 4px 12px rgba(15, 20, 25, 0.08)',
        lg:    '0 30px 60px -30px rgba(15, 20, 25, 0.18)',
        focus: '0 0 0 3px rgba(0, 56, 184, 0.30)',
      },
      transitionTimingFunction: { brand: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    },
  },
  plugins: [],
};
