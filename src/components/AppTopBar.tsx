import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import { AppBar, Box, Button, Chip, Toolbar, Typography } from '@mui/material'
import { signOut } from 'firebase/auth'
import type { Role } from '../features/auth/roles'
import { auth } from '../lib/firebase'

// top bar with the role, user email and logout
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
        <Typography variant="body2" sx={{ mr: 2, display: { xs: 'none', sm: 'block' } }}>
          {email}
        </Typography>
        <Button color="inherit" onClick={() => signOut(auth)}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default AppTopBar
