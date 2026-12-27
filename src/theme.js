// color design tokens export
export const colorTokens = {
  grey: {
    0: '#FFFFFF',
    10: '#F6F6F6',
    50: '#F0F0F0',
    100: '#E0E0E0',
    200: '#C2C2C2',
    300: '#A3A3A3',
    400: '#858585',
    500: '#666666',
    600: '#4D4D4D',
    700: '#333333',
    800: '#1A1A1A',
    900: '#0A0A0A',
    1000: '#000000',
  },
  // Azul del CV maestro (#1F4E79), para que portafolio y hoja de vida se
  // lean como una sola marca.
  primary: {
    50: '#E8F0F8',
    100: '#BFD9F2',
    200: '#8AB8E6',
    300: '#5E95CC',
    400: '#3A73AA',
    500: '#1F4E79',
    600: '#163A5A',
  },
}

// El azul del CV (#1F4E79) da 8.66:1 sobre blanco pero se hunde sobre la
// tarjeta oscura, asi que el acento se define por modo: en oscuro se usa un
// azul claro de la misma familia (#8AB8E6, 7.05:1 sobre #1F2937).
const AZUL_SOBRE_CLARO = '#1F4E79' // 8.66:1 sobre #FFFFFF
const AZUL_SOBRE_OSCURO = '#8AB8E6' // 7.05:1 sobre #1F2937

// MUI usa primary.dark para el hover de los botones contained: tiene que
// alejarse del fondo, no acercarse. En claro oscurece, en oscuro aclara.
const AZUL_HOVER_CLARO = '#163A5A' // 11.75:1 sobre #FFFFFF
const AZUL_HOVER_OSCURO = '#BFD9F2' // 10.08:1 sobre #1F2937

// Fondo tenue para chips en modo oscuro: 15% de #8AB8E6 mezclado sobre
// background.paper. El texto del chip (primary[100]) queda a 7.48:1 sobre el.
const AZUL_TENUE_OSCURO = '#2F3E51'

// Borde de esos chips: marca su limite a 3:1 o mas, que el fondo tenue no da.
const BORDE_TENUE_OSCURO = '#6B7280' // 3.04:1 sobre #1F2937
const BORDE_TENUE_CLARO = '#767676' // 4.54:1 sobre #FFFFFF

const anilloFoco = mode => ({
  outline: `2px solid ${mode === 'dark' ? AZUL_SOBRE_OSCURO : AZUL_SOBRE_CLARO}`,
  outlineOffset: '2px',
})

// mui theme settings
export const themeSettings = mode => {
  return {
    palette: {
      mode,
      // Placa clara para un logo de Experiencia que llegue sin variante oscura.
      // Hoy todos la tienen, asi que no se ve en ninguna tarjeta. En modo claro
      // coincide con background.paper y no se nota.
      placaLogo: '#FFFFFF',
      // La pagina y la tarjeta solo distan 1.05:1 en claro y 1.21:1 en oscuro,
      // asi que el canto de las tarjetas lo da este borde, sin sombra: 1.78:1
      // sobre la tarjeta clara y 2.56:1 sobre la oscura.
      bordeSuperficie: mode === 'dark' ? colorTokens.grey[500] : colorTokens.grey[200],
      ...(mode === 'dark'
        ? {
            // palette values for dark mode
            primary: {
              dark: AZUL_HOVER_OSCURO,
              main: AZUL_SOBRE_OSCURO,
              light: colorTokens.primary[500],
              soft: AZUL_TENUE_OSCURO,
              onSoft: colorTokens.primary[100],
              softBorder: BORDE_TENUE_OSCURO,
            },
            neutral: {
              dark: colorTokens.grey[100],
              main: colorTokens.grey[200],
              mediumMain: colorTokens.grey[300],
              medium: colorTokens.grey[400],
              light: colorTokens.grey[700],
            },
            background: {
              default: '#111827',
              alt: '#1F2937',
              // Sin esto MUI usa su #121212, que contra el #111827 de la
              // pagina da 1.06:1 y deja la barra de navegacion invisible.
              paper: '#1F2937',
            },
          }
        : {
            // palette values for light mode
            primary: {
              dark: AZUL_HOVER_CLARO,
              main: AZUL_SOBRE_CLARO,
              light: colorTokens.primary[50],
              soft: colorTokens.primary[50],
              onSoft: AZUL_SOBRE_CLARO,
              softBorder: BORDE_TENUE_CLARO,
            },
            neutral: {
              dark: colorTokens.grey[700],
              main: colorTokens.grey[500],
              mediumMain: colorTokens.grey[400],
              medium: colorTokens.grey[300],
              light: colorTokens.grey[50],
            },
            background: {
              default: '#F9FAFB',
              alt: '#FFFFFF',
              paper: '#FFFFFF',
            },
          }),
    },
    typography: {
      fontFamily: ['Fira Sans', 'sans-serif'].join(','),
      fontSize: 14,
      h1: {
        fontFamily: ['Fira Sans', 'sans-serif'].join(','),
        fontSize: 'clamp(2.25rem, 5vw, 5rem)',
        lineHeight: 1.15,
      },
      h2: {
        fontFamily: ['Fira Sans', 'sans-serif'].join(','),
        fontSize: 'clamp(1.375rem, 2.75vw, 2.25rem)',
        lineHeight: 1.2,
      },
      h3: {
        fontFamily: ['Fira Sans', 'sans-serif'].join(','),
        fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
        lineHeight: 1.3,
      },
      h4: {
        fontFamily: ['Fira Sans', 'sans-serif'].join(','),
        fontSize: 'clamp(0.9rem, 1.4vw, 1.15rem)',
        lineHeight: 1.35,
      },
      h5: {
        fontFamily: ['Fira Sans', 'sans-serif'].join(','),
        fontSize: 16,
      },
      h6: {
        fontFamily: ['Fira Sans', 'sans-serif'].join(','),
        fontSize: 14,
      },
      // Los pesos que se cargan son 300, 400 y 700: el 500 de MUI salia a 400
      button: { fontWeight: 700 },
      // El texto que se viene a leer, igual en todas las paginas: 16 px hasta
      // 1536 px de ancho y de ahi sube a 18. Con clamp y no con @media: la media
      // query ganaba al fontSize de sx y agrandaba tambien el pie.
      body1: {
        fontSize: 'clamp(1rem, 0.25rem + 0.78vw, 1.125rem)',
        lineHeight: 1.5,
      },
    },
    components: {
      // Anillo de foco de 2 px en el color de acento, que llega a 3:1 (WCAG
      // 1.4.11) sobre la pagina, las tarjetas, la barra y el pie. Sin el, MUI
      // solo pinta una mancha tenue. Enlaces y botones comparten el mismo.
      MuiCssBaseline: {
        styleOverrides: {
          'a:focus-visible': anilloFoco(mode),
          // Quien pide menos movimiento no ve transiciones: ni el cajon que
          // entra, ni las tarjetas, ni los botones. El giro de carga se queda,
          // porque es lo que dice que la pagina sigue cargando.
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': { transitionDuration: '0.01ms !important' },
          },
          // En papel, ningun titulo queda solo al final de una hoja
          '@media print': {
            'h1, h2, h3': { breakAfter: 'avoid' },
          },
        },
      },
      // En oscuro MUI aclara cada superficie segun su elevacion. Sin esa capa,
      // tarjetas, barra y cajon son background.paper y las cifras de contraste
      // de este archivo son las que se ven.
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: 'none' } },
      },
      // Borde y nada mas: con sombra o con una franja de color parecian botones,
      // y no abren nada. En papel, una tarjeta no se parte entre dos hojas.
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: ({ theme }) => ({
            border: `1px solid ${theme.palette.bordeSuperficie}`,
            '@media print': { breakInside: 'avoid' },
          }),
        },
      },
      MuiButtonBase: {
        styleOverrides: {
          root: { '&.Mui-focusVisible': anilloFoco(mode) },
        },
      },
      // 44 px de zona tactil. El anillo va por dentro en los que tocan el borde
      // de la barra, del pie o del cajon, donde por fuera quedaria cortado.
      MuiIconButton: {
        styleOverrides: {
          root: {
            minWidth: 44,
            minHeight: 44,
            '&.Mui-focusVisible': { outlineOffset: '-2px' },
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: { '&.Mui-focusVisible': { outlineOffset: '-2px' } },
        },
      },
      MuiButton: {
        styleOverrides: { root: { minHeight: 44 } },
      },
    },
  }
}
