import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export type LoginCredentials = {
  email: string;
  password: string;
  uniqueKey: string;
};

export const login = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string; email?: string };
    if (!res.ok) {
      return rejectWithValue(data.error ?? "Login failed");
    }
    return { email: data.email ?? credentials.email };
  }
);

export const fetchSession = createAsyncThunk("auth/fetchSession", async (_, { rejectWithValue }) => {
  const res = await fetch("/api/auth/session", { credentials: "include" });
  if (!res.ok) {
    return rejectWithValue("Could not verify session");
  }
  const data = (await res.json()) as { authenticated: boolean; email: string | null };
  return data;
});

export const logout = createAsyncThunk("auth/logout", async () => {
  await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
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
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;