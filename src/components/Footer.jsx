import EmailIcon from '@mui/icons-material/Email'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import PhoneIcon from '@mui/icons-material/Phone'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import {
  Box,
  IconButton,
  Paper,
  Typography,
  useTheme,
} from '@mui/material'

import { useT } from '../locales/useT'

// Color al pasar el puntero, por modo: cada uno llega a 3:1 sobre el pie. El
// verde de WhatsApp (#25D366) se quedaba en 1.7:1 sobre el pie claro.
const SOCIAL_COLORS = {
  light: { linkedin: '#0E76A8', whatsapp: '#128C7E' },
  dark: { linkedin: '#6CB8E0', whatsapp: '#25D366' },
}

export const ALTURA_FOOTER = '48px'

// Fijo solo desde lg, el mismo tramo en que la barra muestra el menu completo.
// Por debajo cierra la pagina: barra y pie fijos ocupaban casi un tercio de un
// telefono en horizontal, que pasa de 900 px de ancho. Donde es fijo sale del
// flujo, y LayoutPublic reserva esta altura para que no tape nada.
export const RESERVA_FOOTER = { xs: 0, lg: ALTURA_FOOTER }

const Footer = () => {
  const t = useT()
  const theme = useTheme()
  const neutralLight = theme.palette.neutral.light
  const dark = theme.palette.neutral.dark
  const principal = theme.palette.primary.main
  const social = SOCIAL_COLORS[theme.palette.mode]

  const contactos = [
    {
      key: 'tel',
      icon: PhoneIcon,
      // RFC 3966 no admite espacios en un tel:. El texto visible si los lleva,
      // pero el URI tiene que ir compacto.
      href: `tel:${t.contacto.telefono.replace(/\s/g, '')}`,
      label: t.contacto.telefono,
      aria: t.footer.aria.telefono,
    },
    {
      key: 'mail',
      icon: EmailIcon,
      href: `mailto:${t.contacto.email}`,
      label: t.contacto.email,
      aria: t.footer.aria.email,
    },
  ]

  const redes = [
    {
      key: 'linkedin',
      icon: LinkedInIcon,
      url: t.contacto.linkedin,
      hover: social.linkedin,
      aria: t.footer.aria.linkedin,
    },
    {
      key: 'github',
      icon: GitHubIcon,
      url: t.contacto.github,
      hover: principal,
      aria: t.footer.aria.github,
    },
    {
      key: 'whatsapp',
      icon: WhatsAppIcon,
      url: t.contacto.whatsapp,
      hover: social.whatsapp,
      aria: t.footer.aria.whatsapp,
    },
  ]

  return (
    <Paper
      component='footer'
      square
      elevation={0}
      sx={{
        position: { xs: 'static', lg: 'fixed' },
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: theme.zIndex.appBar,
        height: ALTURA_FOOTER,
        flexShrink: 0,
        backgroundColor: neutralLight,
        borderTop: `1px solid ${theme.palette.divider}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1,
        px: { xs: 0.5, sm: 2 },
        '@media print': { display: 'none' },
      }}
    >
      {/* Contacto: en movil solo el icono, el texto entra a partir de sm */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          alignSelf: 'stretch',
          gap: { xs: 0, sm: 2 },
          minWidth: 0
        }}>
        {contactos.map(({ key, icon: Icon, href, label, aria }) => (
          <Box
            key={key}
            component='a'
            href={href}
            aria-label={`${aria}: ${label}`}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              // Ocupa todo el alto del footer para dar area de pulsacion
              alignSelf: 'stretch',
              minWidth: 44,
              gap: '0.35rem',
              px: { xs: 1.25, sm: 0 },
              color: dark,
              textDecoration: 'none',
              '&:hover': { color: principal },
              // Hacia dentro: el enlace llega al borde del pie
              '&:focus-visible': { outlineOffset: '-2px' },
            }}
          >
            <Icon sx={{ fontSize: { xs: 20, sm: 18 }, color: principal, flexShrink: 0 }} />
            <Typography
              component='span'
              noWrap
              sx={{
                fontSize: '0.85rem',
                display: { xs: 'none', sm: 'inline' }
              }}>
              {label}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0
        }}>
        {redes.map(({ key, icon: Icon, url, hover, aria }) => (
          <IconButton
            key={key}
            component='a'
            href={url}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={aria}
            sx={{ color: dark, '&:hover': { color: hover } }}
          >
            <Icon sx={{ fontSize: { xs: 22, sm: 24 } }} />
          </IconButton>
        ))}
      </Box>
    </Paper>
  )
}
export default Footer
