module.exports = {
    darkMode: 'class',
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: 'var(--color-primary)', /* slate-800 / blue-500 */
                    foreground: 'var(--color-primary-foreground)' /* white */
                },
                secondary: {
                    DEFAULT: 'var(--color-secondary)', /* blue-700 / blue-400 */
                    foreground: 'var(--color-secondary-foreground)' /* white / slate-900 */
                },
                accent: {
                    DEFAULT: 'var(--color-accent)', /* orange-500 / orange-400 */
                    foreground: 'var(--color-accent-foreground)' /* white / slate-900 */
                },
                background: 'var(--color-background)', /* slate-50 / slate-900 */
                foreground: 'var(--color-foreground)', /* gray-900 / slate-100 */
                card: {
                    DEFAULT: 'var(--color-card)', /* white / slate-800 */
                    foreground: 'var(--color-card-foreground)' /* gray-700 / slate-100 */
                },
                popover: {
                    DEFAULT: 'var(--color-popover)', /* white / slate-800 */
                    foreground: 'var(--color-popover-foreground)' /* gray-700 / slate-100 */
                },
                muted: {
                    DEFAULT: 'var(--color-muted)', /* slate-100 / slate-700 */
                    foreground: 'var(--color-muted-foreground)' /* gray-600 / slate-400 */
                },
                border: 'var(--color-border)', /* slate-200 / slate-700 */
                input: 'var(--color-input)', /* slate-200 / slate-700 */
                ring: 'var(--color-ring)', /* orange-500 / orange-400 */
                success: {
                    DEFAULT: 'var(--color-success)', /* green-500 / green-400 */
                    foreground: 'var(--color-success-foreground)' /* white / slate-900 */
                },
                warning: {
                    DEFAULT: 'var(--color-warning)', /* amber-500 / amber-400 */
                    foreground: 'var(--color-warning-foreground)' /* gray-900 / slate-900 */
                },
                error: {
                    DEFAULT: 'var(--color-error)', /* red-500 / red-400 */
                    foreground: 'var(--color-error-foreground)' /* white / slate-900 */
                },
                destructive: {
                    DEFAULT: 'var(--color-destructive)', /* red-500 / red-400 */
                    foreground: 'var(--color-destructive-foreground)' /* white / slate-900 */
                }
            },
            fontFamily: {
                heading: ['var(--font-heading)', 'sans-serif'],
                body: ['var(--font-body)', 'sans-serif'],
                caption: ['var(--font-caption)', 'sans-serif'],
                data: ['var(--font-data)', 'monospace']
            },
            borderRadius: {
                sm: 'var(--radius-sm)',
                md: 'var(--radius-md)',
                lg: 'var(--radius-lg)',
                xl: 'var(--radius-xl)'
            },
            boxShadow: {
                'elevation-1': 'var(--shadow-sm)',
                'elevation-2': 'var(--shadow-md)',
                'elevation-3': 'var(--shadow-lg)',
                'elevation-4': 'var(--shadow-xl)'
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '128': '32rem'
            },
            ringWidth: {
                '3': '3px'
            },
            ringOffsetWidth: {
                '3': '3px'
            }
        }
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('tailwindcss-animate')
    ]
}