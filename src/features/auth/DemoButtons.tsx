import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettingsOutlined'
import LocalShippingIcon from '@mui/icons-material/LocalShippingOutlined'
import { Box, Button, Stack, Typography } from '@mui/material'
import { demoAccounts } from './demoAccounts'

type Account = { email: string; password: string }

type DemoButtonsProps = {
  disabled: boolean
  onFill: (account: Account) => void
}

// buttons that fill the login form, with the email of each role under them
function DemoButtons({ disabled, onFill }: DemoButtonsProps) {
  return (
    <Box>
      <Stack direction="row" spacing={1}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<AdminPanelSettingsIcon />}
          disabled={disabled}
          onClick={() => onFill(demoAccounts.admin)}
        >
          Fill admin
        </Button>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LocalShippingIcon />}
          disabled={disabled}
          onClick={() => onFill(demoAccounts.driver)}
        >
          Fill driver
        </Button>
      </Stack>

      <Box sx={{ mt: 1, px: 1.5, py: 1, bgcolor: 'grey.100', borderRadius: 1 }}>
        <Typography variant="body2">
          <b>Admin:</b> {demoAccounts.admin.email}
        </Typography>
        <Typography variant="body2">
          <b>Driver:</b> {demoAccounts.driver.email}
        </Typography>
      </Box>
    </Box>
  )
}

export default DemoButtons
