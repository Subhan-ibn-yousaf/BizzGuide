import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  clearClientSession,
  readClientSession,
  saveClientSession,
  verifyStaticCredentials,
} from "@/lib/auth/client-auth";

export type LoginCredentials = {
  email: string;
  password: string;
  uniqueKey: string;
};

export const login = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    const { email, password, uniqueKey } = credentials;
    if (!verifyStaticCredentials(email, password, uniqueKey)) {
      return rejectWithValue("Galat email, password ya unique key.");
    }
    saveClientSession({ email, password, uniqueKey });
    return { email: email.trim().toLowerCase() };
  }
);

export const fetchSession = createAsyncThunk("auth/fetchSession", async () => {
  return readClientSession();
});

export const logout = createAsyncThunk("auth/logout", async () => {
  clearClientSession();
});

type AuthState = {
  isAuthenticated: boolean;
  email: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  sessionChecked: boolean;
};

const initialState: AuthState = {
  isAuthenticated: false,
  email: null,
  status: "idle",
  error: null,
  sessionChecked: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.isAuthenticated = true;
        state.email = action.payload.email;
        state.sessionChecked = true;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.isAuthenticated = false;
        state.error = (action.payload as string) ?? action.error.message ?? "Login failed";
      })
      .addCase(fetchSession.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSession.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.sessionChecked = true;
        state.isAuthenticated = action.payload.authenticated;
        state.email = action.payload.email;
      })
      .addCase(fetchSession.rejected, (state) => {
        state.status = "failed";
        state.sessionChecked = true;
        state.isAuthenticated = false;
        state.email = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.email = null;
        state.status = "idle";
        state.error = null;
        state.sessionChecked = true;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;