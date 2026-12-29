import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useState, type SubmitEvent } from 'react'
import { Navigate } from 'react-router'
import { useAppSelector } from '../../app/hooks'
import { auth } from '../../lib/firebase'
import { demoAccounts } from './demoAccounts'
import { getFieldErrors, getLoginErrorMessage } from './loginHelpers'
import PasswordField from './PasswordField'
import { homePaths } from './roles'

const noErrors = { email: '', password: '' }

// login form for admin and driver
function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState(noErrors)
  const [loginError, setLoginError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const user = useAppSelector((state) => state.auth.user)

  if (user) {
    return <Navigate to={homePaths[user.role]} replace />
  }

  // puts a demo email and password into the form
  function fillDemoAccount(account: { email: string; password: string }) {
    setEmail(account.email)
    setPassword(account.password)
    setFieldErrors(noErrors)
    setLoginError('')
  }

  // checks the form, then logs in with firebase
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoginError('')

    const errors = getFieldErrors(email, password)
    setFieldErrors(errors)
    if (errors.email || errors.password) {
      return
    }

    setIsLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
      setLoginError(getLoginErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        bgcolor: 'grey.100',
      }}
    >
      <Card variant="outlined" sx={{ width: '100%', maxWidth: 400 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack component="form" spacing={2} noValidate onSubmit={handleSubmit}>
            <Box sx={{ textAlign: 'center', mb: 1 }}>
              <LocalShippingIcon color="primary" sx={{ fontSize: 48 }} />
              <Typography variant="h5" component="h1">
                Dispatch Console
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Log in to manage deliveries
              </Typography>
            </Box>

            {loginError && <Alert severity="error">{loginError}</Alert>}

            <TextField
              label="Email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={Boolean(fieldErrors.email)}
              helperText={fieldErrors.email}
              disabled={isLoading}
            />
            <PasswordField
              value={password}
              onChange={setPassword}
              error={fieldErrors.password}
              disabled={isLoading}
            />

            <Button type="submit" variant="contained" size="large" loading={isLoading}>
              Log in
            </Button>

            <Divider sx={{ color: 'text.secondary', typography: 'body2' }}>Demo accounts</Divider>

            <Stack direction="row" spacing={1}>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                disabled={isLoading}
                onClick={() => fillDemoAccount(demoAccounts.admin)}
              >
                Fill admin
              </Button>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                disabled={isLoading}
                onClick={() => fillDemoAccount(demoAccounts.driver)}
              >
                Fill driver
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}

export default LoginPage
