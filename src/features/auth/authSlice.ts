import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Role } from './roles'

export type AuthUser = {
  uid: string
  email: string
  role: Role
}

type AuthState = {
  user: AuthUser | null
  isChecking: boolean
}

const initialState: AuthState = {
  user: null,
  // Firebase restores a saved session after the app loads, so "no user" is not yet an answer.
  isChecking: true,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authChanged(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload
      state.isChecking = false
    },
  },
})

export const { authChanged } = authSlice.actions
export default authSlice.reducer
