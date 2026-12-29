import { Navigate, Route, Routes, useLocation } from 'react-router'
import { LoginSkeleton, PageSkeleton } from '../components/Skeletons'
import AdminPage from '../features/admin/AdminPage'
import LoginPage from '../features/auth/LoginPage'
import RequireRole from '../features/auth/RequireRole'
import { useAuthListener } from '../features/auth/useAuthListener'
import WorkspacePage from '../features/driver/WorkspacePage'
import { useAppSelector } from './hooks'

// shows the page for the current address
function App() {
  useAuthListener()
  const isChecking = useAppSelector((state) => state.auth.isChecking)
  const { pathname } = useLocation()

  // routes wait here, so a refresh does not send a logged in user to /login
  if (isChecking) {
    return pathname === '/login' ? <LoginSkeleton /> : <PageSkeleton />
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireRole role="admin" />}>
        <Route path="/admin" element={<AdminPage />} />
      </Route>
      <Route element={<RequireRole role="user" />}>
        <Route path="/workspace" element={<WorkspacePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
