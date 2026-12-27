import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord'

// Lista de puntos de las tarjetas, al tamaño del texto principal
const BulletList = ({ items, color, sx }) => (
  <List dense disablePadding sx={sx}>
    {items.map(item => (
      <ListItem key={item} disablePadding sx={{ alignItems: 'flex-start' }}>
        {/* Alto de un renglon, para que el punto quede centrado en el primero */}
        <Box
          sx={{
            typography: 'body1',
            display: 'flex',
            alignItems: 'center',
            height: '1.5em',
            mt: '4px',
            mr: '0.5rem',
            flexShrink: 0
          }}>
          <FiberManualRecordIcon sx={{ fontSize: '0.5rem', color: 'primary.main' }} />
        </Box>
        <ListItemText primary={item} slotProps={{ primary: { variant: 'body1', sx: { color } } }} />
      </ListItem>
    ))}
  </List>
)
export default BulletList
