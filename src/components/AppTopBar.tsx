import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import LogoutIcon from '@mui/icons-material/Logout'
import { AppBar, Box, Chip, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import { signOut } from 'firebase/auth'
import type { Role } from '../features/auth/roles'
import { auth } from '../lib/firebase'
import UserMenu from './UserMenu'

// top bar with the role, logout and account menu
function AppTopBar({ email, role }: { email: string; role: Role }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <LocalShippingIcon sx={{ mr: 1, display: { xs: 'none', sm: 'block' } }} />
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
        <Tooltip title="Logout">
          <IconButton color="inherit" aria-label="Logout" onClick={() => signOut(auth)}>
            <LogoutIcon />
          </IconButton>
        </Tooltip>
        <UserMenu email={email} role={role} />
      </Toolbar>
    </AppBar>
  )
}

export default AppTopBar
