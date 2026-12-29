import LogoutIcon from '@mui/icons-material/Logout'
import { AppBar, Box, Button, Chip, Toolbar, Typography } from '@mui/material'
import { signOut } from 'firebase/auth'
import { pageWidths, type Role } from '../features/auth/roles'
import { auth } from '../lib/firebase'
import Logo from './Logo'
import UserMenu from './UserMenu'

// top bar with the role, logout and account menu
function AppTopBar({ email, role }: { email: string; role: Role }) {
  return (
    <AppBar position="static">
      {/* same side space as the pages under it */}
      <Toolbar
        sx={{ px: { xs: 1.5, sm: 3 }, width: '100%', maxWidth: pageWidths[role], mx: 'auto' }}
      >
        <Box sx={{ mr: 1.5, display: { xs: 'none', sm: 'flex' } }}>
          <Logo size={32} isInverted />
        </Box>
        <Typography variant="h6" noWrap sx={{ mr: 1.5 }}>
          Dispatch Console
        </Typography>
        {/* shows which account is open, also on phones */}
        <Chip
          size="small"
          label={role === 'admin' ? 'Admin' : 'Driver'}
          sx={{ color: 'inherit', bgcolor: 'rgba(255, 255, 255, 0.2)' }}
        />
        <Box sx={{ flexGrow: 1 }} />
        {/* logout stays in plain sight, the task asks for a clear logout */}
        <Button
          color="inherit"
          aria-label="Logout"
          startIcon={<LogoutIcon />}
          onClick={() => signOut(auth)}
          sx={{
            minWidth: 0,
            mr: { xs: 0.5, sm: 1 },
            '& .MuiButton-startIcon': { ml: { xs: 0, sm: -0.5 }, mr: { xs: 0, sm: 1 } },
          }}
        >
          {/* phones only have room for the icon */}
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Logout
          </Box>
        </Button>
        <UserMenu email={email} role={role} />
      </Toolbar>
    </AppBar>
  )
}

export default AppTopBar
