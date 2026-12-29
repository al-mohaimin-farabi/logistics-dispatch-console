import { Navigate, Outlet } from 'react-router'
import { useAppSelector } from '../../app/hooks'
import AppTopBar from '../../components/AppTopBar'
import { homePaths, type Role } from './roles'

// lets only the given role open the page
function RequireRole({ role }: { role: Role }) {
  const user = useAppSelector((state) => state.auth.user)

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== role) {
    return <Navigate to={homePaths[user.role]} replace />
  }

  return (
    <>
      <AppTopBar email={user.email} role={user.role} />
      <Outlet />
    </>
  )
}

export default RequireRole
