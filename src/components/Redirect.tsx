import { Navigate } from 'react-router'
import { RouteSkeleton } from './Skeletons'

// moves to another page and shows its grey shapes until that page is ready
function Redirect({ to }: { to: string }) {
  return (
    <>
      <RouteSkeleton pathname={to} />
      <Navigate to={to} replace />
    </>
  )
}

export default Redirect
