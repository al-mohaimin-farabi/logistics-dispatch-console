import { Box } from '@mui/material'
import { Outlet } from 'react-router'
import { useAppSelector } from '../../app/hooks'
import AppTopBar from '../../components/AppTopBar'
import Redirect from '../../components/Redirect'
import { homePaths, pageWidths, type Role } from './roles'

// lets only the given role open the page
function RequireRole({ role }: { role: Role }) {
  const user = useAppSelector((state) => state.auth.user)

  if (!user) {
    return <Redirect to="/login" />
  }

  if (user.role !== role) {
    return <Redirect to={homePaths[user.role]} />
  }

  return (
    <Box sx={{ height: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <AppTopBar email={user.email} role={user.role} />
      {/* only this part scrolls, its scrollbar space is kept so nothing jumps sideways */}
      <Box component="main" sx={{ flexGrow: 1, overflowY: 'auto', scrollbarGutter: 'stable' }}>
        {/* centred, so lines do not stretch across a very wide screen */}
        <Box sx={{ maxWidth: pageWidths[role], mx: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}

export default RequireRole
