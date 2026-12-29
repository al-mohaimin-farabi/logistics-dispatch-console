import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import { signOut } from 'firebase/auth'
import { auth } from '../lib/firebase'

// top bar with the user email and logout
function AppTopBar({ email }: { email: string }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Dispatch Console
        </Typography>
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
