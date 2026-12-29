import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { FirebaseError } from 'firebase/app'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useState, type SubmitEvent } from 'react'
import { Navigate } from 'react-router'
import { useAppSelector } from '../../app/hooks'
import { auth } from '../../lib/firebase'
import { demoAccounts } from './demoAccounts'
import { homePaths } from './roles'

const noErrors = { email: '', password: '' }

function getLoginErrorMessage(error: unknown) {
  if (error instanceof FirebaseError && error.code === 'auth/invalid-credential') {
    return 'Wrong email or password'
  }
  return 'Could not log in, please try again'
}

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState(noErrors)
  const [loginError, setLoginError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const user = useAppSelector((state) => state.auth.user)

  if (user) {
    return <Navigate to={homePaths[user.role]} replace />
  }

  function fillDemoAccount(account: { email: string; password: string }) {
    setEmail(account.email)
    setPassword(account.password)
    setFieldErrors(noErrors)
    setLoginError('')
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoginError('')

    // text@text.text without spaces
    const isValidEmail = /^\S+@\S+\.\S+$/.test(email)
    const errors = {
      email: isValidEmail ? '' : 'Enter a valid email',
      password: password ? '' : 'Enter your password',
    }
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
            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={Boolean(fieldErrors.password)}
              helperText={fieldErrors.password}
              disabled={isLoading}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        edge="end"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button type="submit" variant="contained" size="large" loading={isLoading}>
              Log in
            </Button>

            <Divider sx={{ color: 'text.secondary', typography: 'body2' }}>Demo accounts</Divider>

            <Stack direction="row" spacing={1}>
              <Button fullWidth variant="outlined" size="large" disabled={isLoading} onClick={() => fillDemoAccount(demoAccounts.admin)}>
                Fill admin
              </Button>
              <Button fullWidth variant="outlined" size="large" disabled={isLoading} onClick={() => fillDemoAccount(demoAccounts.driver)}>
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
