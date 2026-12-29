import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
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
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Card sx={{ width: '100%', maxWidth: 400 }}>
        <CardContent>
          <Stack component="form" spacing={2} noValidate onSubmit={handleSubmit}>
            <Typography variant="h5" component="h1">
              Dispatch Console
            </Typography>

            {loginError && <Alert severity="error">{loginError}</Alert>}

            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={Boolean(fieldErrors.email)}
              helperText={fieldErrors.email}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={Boolean(fieldErrors.password)}
              helperText={fieldErrors.password}
            />

            <Button type="submit" variant="contained" loading={isLoading}>
              Log in
            </Button>

            <Stack direction="row" spacing={1}>
              <Button fullWidth variant="outlined" onClick={() => fillDemoAccount(demoAccounts.admin)}>
                Fill admin
              </Button>
              <Button fullWidth variant="outlined" onClick={() => fillDemoAccount(demoAccounts.driver)}>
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
