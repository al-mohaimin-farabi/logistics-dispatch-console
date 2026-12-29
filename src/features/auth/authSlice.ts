import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Role } from "./roles";

export type AuthUser = {
  uid: string;
  email: string;
  role: Role;
};

type AuthState = {
  user: AuthUser | null;
  isChecking: boolean;
};

const initialState: AuthState = {
  user: null,
  // true at start, until firebase checks the saved login
  isChecking: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authChanged(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
      state.isChecking = false;
    },
  },
});

export const { authChanged } = authSlice.actions;
export default authSlice.reducer;
