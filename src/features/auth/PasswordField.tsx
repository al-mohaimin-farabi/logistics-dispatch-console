import LockIcon from '@mui/icons-material/LockOutlined'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import { IconButton, InputAdornment, TextField } from '@mui/material'
import { useState } from 'react'

type PasswordFieldProps = {
  value: string
  error: string
  disabled: boolean
  onChange: (value: string) => void
}

// password box with a show and hide button
function PasswordField({ value, error, disabled, onChange }: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false)

  const toggleButton = (
    <InputAdornment position="end">
      <IconButton
        edge="end"
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        onClick={() => setShowPassword(!showPassword)}
        disabled={disabled}
      >
        {showPassword ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </InputAdornment>
  )

  return (
    <TextField
      label="Password"
      type={showPassword ? 'text' : 'password'}
      autoComplete="current-password"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={Boolean(error)}
      helperText={error}
      disabled={disabled}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <LockIcon />
            </InputAdornment>
          ),
          endAdornment: toggleButton,
        },
      }}
    />
  )
}

export default PasswordField
