import LoginIcon from '@mui/icons-material/Login'
import MailIcon from '@mui/icons-material/MailOutlined'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useState, type SubmitEvent } from 'react'
import { useAppSelector } from '../../app/hooks'
import Logo from '../../components/Logo'
import Redirect from '../../components/Redirect'
import { auth } from '../../lib/firebase'
import DemoButtons from './DemoButtons'
import LoginBackground from './LoginBackground'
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
    return <Redirect to={homePaths[user.role]} />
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
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <LoginBackground />
      {/* relative keeps the card above the lines */}
      <Card
        variant="outlined"
        sx={{ position: 'relative', width: '100%', maxWidth: 420, boxShadow: 3 }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack component="form" spacing={2} noValidate onSubmit={handleSubmit}>
            <Box sx={{ textAlign: 'center', mb: 1 }}>
              <Logo size={56} />
              <Typography variant="h5" component="h1" sx={{ mt: 1 }}>
                Dispatch Console
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                Log in as the dispatch manager to assign parcels, or as the driver to run your
                route.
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
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <MailIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <PasswordField
              value={password}
              onChange={setPassword}
              error={fieldErrors.password}
              disabled={isLoading}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={<LoginIcon />}
              loading={isLoading}
              loadingPosition="start"
            >
              Log in
            </Button>

            <Divider sx={{ color: 'text.secondary', typography: 'body2' }}>Demo accounts</Divider>

            <DemoButtons disabled={isLoading} onFill={fillDemoAccount} />
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}

export default LoginPage
