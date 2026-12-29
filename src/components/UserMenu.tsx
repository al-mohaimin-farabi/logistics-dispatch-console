import LogoutIcon from '@mui/icons-material/Logout'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material'
import { signOut } from 'firebase/auth'
import { useState } from 'react'
import { useAppDispatch } from '../app/hooks'
import type { Role } from '../features/auth/roles'
import { filtersCleared } from '../features/shipments/filtersSlice'
import { seedShipments } from '../features/shipments/seedShipments'
import { auth } from '../lib/firebase'

// round button with the user initials, opens a small menu
function UserMenu({ email, role }: { email: string; role: Role }) {
  const dispatch = useAppDispatch()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const initials = email.slice(0, 2).toUpperCase()

  // gets fresh shipments from DummyJSON, all changes are replaced
  function resetDemoData() {
    dispatch(filtersCleared())
    dispatch(seedShipments())
    setAnchor(null)
  }

  return (
    <>
      <IconButton aria-label="Account menu" onClick={(event) => setAnchor(event.currentTarget)}>
        <Avatar
          sx={{ width: 36, height: 36, fontSize: 14, bgcolor: '#fff', color: 'primary.main' }}
        >
          {initials}
        </Avatar>
      </IconButton>

      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="subtitle2">{email}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {role === 'admin' ? 'Dispatch Manager' : 'Delivery Driver'}
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={resetDemoData}>
          <ListItemIcon>
            <RestartAltIcon fontSize="small" />
          </ListItemIcon>
          Reset demo data
        </MenuItem>
        <MenuItem onClick={() => signOut(auth)}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </>
  )
}

export default UserMenu
