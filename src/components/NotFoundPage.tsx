import HomeIcon from '@mui/icons-material/HomeOutlined'
import { Box, Button, Typography } from '@mui/material'
import { Link } from 'react-router'
import { useAppSelector } from '../app/hooks'
import { homePaths } from '../features/auth/roles'
import Logo from './Logo'

// shown for any address the app does not have
function NotFoundPage() {
  const user = useAppSelector((state) => state.auth.user)

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        p: 2,
        textAlign: 'center',
      }}
    >
      <Logo size={56} />
      <Typography variant="h5" component="h1">
        Page not found
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        There is nothing at this address.
      </Typography>
      <Button
        component={Link}
        to={user ? homePaths[user.role] : '/login'}
        variant="contained"
        startIcon={<HomeIcon />}
      >
        {user ? 'Go to my dashboard' : 'Go to login'}
      </Button>
    </Box>
  )
}

export default NotFoundPage
