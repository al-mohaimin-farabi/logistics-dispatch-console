import { onAuthStateChanged } from 'firebase/auth'
import { useEffect } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { auth } from '../../lib/firebase'
import { authChanged } from './authSlice'
import { getRole } from './roles'

// keeps the redux user same as the firebase user
export function useAuthListener() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    // firebase calls this on every login and logout
    const stopListening = onAuthStateChanged(auth, (firebaseUser) => {
      const email = firebaseUser?.email ?? ''
      const role = getRole(email)

      if (firebaseUser && role) {
        dispatch(authChanged({ uid: firebaseUser.uid, email, role }))
      } else {
        dispatch(authChanged(null))
      }
    })

    return stopListening
  }, [dispatch])
}
