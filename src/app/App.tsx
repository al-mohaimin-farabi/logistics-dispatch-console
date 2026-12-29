import { Typography } from '@mui/material'
import { useAuthListener } from '../features/auth/useAuthListener'
import { useAppSelector } from './hooks'

function App() {
  useAuthListener()
  const { user, isChecking } = useAppSelector((state) => state.auth)

  if (isChecking) {
    return <Typography>Checking login...</Typography>
  }

  if (!user) {
    return <Typography>Not logged in</Typography>
  }

  return <Typography>Logged in as {user.email}</Typography>
}

export default App
