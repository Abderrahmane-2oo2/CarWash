


// ============================================================
// auth/types.ts
// ============================================================
export interface User {
  id: number;
  name: string;
  email: string;
  email_verified: boolean;
  created_at: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface ResetPasswordPayload {
  token: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  password: string;
  password_confirmation: string;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}


// ============================================================
// auth/authService.ts
// ============================================================
import axios, { AxiosError } from "axios";
import type {
  User,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  ChangePasswordPayload,
  ApiError,
} from "./types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

// Attach token from localStorage on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Centralised error extraction
export function extractApiError(err: unknown): ApiError {
  const axiosErr = err as AxiosError<ApiError>;
  return (
    axiosErr.response?.data ?? { message: "An unexpected error occurred." }
  );
}

// ── Endpoints ──────────────────────────────────────────────

export const authService = {
  async register(payload: RegisterPayload): Promise<{ user: User; token: string }> {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },

  async login(payload: LoginPayload): Promise<{ user: User; token: string }> {
    const { data } = await api.post("/auth/login", payload);
    return data;
  },

  async logout(): Promise<void> {
    await api.post("/auth/logout");
  },

  async logoutAll(): Promise<void> {
    await api.post("/auth/logout-all");
  },

  async me(): Promise<User> {
    const { data } = await api.get("/auth/me");
    return data.user;
  },

  async forgotPassword(email: string): Promise<string> {
    const { data } = await api.post("/auth/forgot-password", { email });
    return data.message;
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<string> {
    const { data } = await api.post("/auth/reset-password", payload);
    return data.message;
  },

  async changePassword(payload: ChangePasswordPayload): Promise<string> {
    const { data } = await api.put("/auth/change-password", payload);
    return data.message;
  },

  async resendVerificationEmail(): Promise<string> {
    const { data } = await api.post("/auth/email/resend");
    return data.message;
  },
};


// ============================================================
// auth/AuthContext.tsx
// ============================================================
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { authService, extractApiError } from "./authService";
import type {
  AuthState,
  LoginPayload,
  RegisterPayload,
  User,
} from "./types";

// ── Reducer ────────────────────────────────────────────────

type Action =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_USER"; payload: { user: User; token: string } }
  | { type: "CLEAR" };

function reducer(state: AuthState, action: Action): AuthState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_USER":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case "CLEAR":
      return { user: null, token: null, isAuthenticated: false, isLoading: false };
    default:
      return state;
  }
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("auth_token"),
  isLoading: true,
  isAuthenticated: false,
};

// ── Context ────────────────────────────────────────────────

interface AuthContextValue extends AuthState {
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hydrate from stored token on mount
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      dispatch({ type: "CLEAR" });
      return;
    }
    authService
      .me()
      .then((user) => dispatch({ type: "SET_USER", payload: { user, token } }))
      .catch(() => {
        localStorage.removeItem("auth_token");
        dispatch({ type: "CLEAR" });
      });
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const { user, token } = await authService.login(payload);
      localStorage.setItem("auth_token", token);
      dispatch({ type: "SET_USER", payload: { user, token } });
    } catch (err) {
      dispatch({ type: "SET_LOADING", payload: false });
      throw extractApiError(err);
    }
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const { user, token } = await authService.register(payload);
      localStorage.setItem("auth_token", token);
      dispatch({ type: "SET_USER", payload: { user, token } });
    } catch (err) {
      dispatch({ type: "SET_LOADING", payload: false });
      throw extractApiError(err);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      localStorage.removeItem("auth_token");
      dispatch({ type: "CLEAR" });
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("auth_token");
    if (!token) return;
    const user = await authService.me();
    dispatch({ type: "SET_USER", payload: { user, token } });
  }, []);

  const value = useMemo(
    () => ({ ...state, login, register, logout, refreshUser }),
    [state, login, register, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}


// ============================================================
// auth/LoginForm.tsx
// ============================================================
import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import type { ApiError } from "./types";

export function LoginForm({ onSuccess }: { onSuccess?: () => void }) {
  const { login, isLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<ApiError | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors(null);
    try {
      await login({ email, password, remember });
      onSuccess?.();
    } catch (err) {
      setErrors(err as ApiError);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Sign in</h2>

      {errors?.message && <p className="error-banner">{errors.message}</p>}

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        {errors?.errors?.email && (
          <span className="field-error">{errors.errors.email[0]}</span>
        )}
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        {errors?.errors?.password && (
          <span className="field-error">{errors.errors.password[0]}</span>
        )}
      </label>

      <label className="checkbox">
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
        Remember me
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}


// ============================================================
// auth/RegisterForm.tsx
// ============================================================
import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import type { ApiError } from "./types";

export function RegisterForm({ onSuccess }: { onSuccess?: () => void }) {
  const { register, isLoading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errors, setErrors] = useState<ApiError | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors(null);
    try {
      await register({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      onSuccess?.();
    } catch (err) {
      setErrors(err as ApiError);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Create account</h2>

      {errors?.message && <p className="error-banner">{errors.message}</p>}

      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoComplete="name"
        />
        {errors?.errors?.name && (
          <span className="field-error">{errors.errors.name[0]}</span>
        )}
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        {errors?.errors?.email && (
          <span className="field-error">{errors.errors.email[0]}</span>
        )}
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
        {errors?.errors?.password && (
          <span className="field-error">{errors.errors.password[0]}</span>
        )}
      </label>

      <label>
        Confirm Password
        <input
          type="password"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
          autoComplete="new-password"
        />
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}


// ============================================================
// auth/ForgotPasswordForm.tsx
// ============================================================
import React, { useState } from "react";
import { authService, extractApiError } from "./authService";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      const msg = await authService.forgotPassword(email);
      setMessage(msg);
    } catch (err) {
      setError(extractApiError(err).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Forgot password</h2>

      {message && <p className="success-banner">{message}</p>}
      {error   && <p className="error-banner">{error}</p>}

      <label>
        Email address
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Sending…" : "Send reset link"}
      </button>
    </form>
  );
}


// ============================================================
// auth/ResetPasswordForm.tsx
// ============================================================
import React, { useState } from "react";
import { authService, extractApiError } from "./authService";
import type { ApiError } from "./types";

interface Props {
  token: string;
  email: string;
  onSuccess?: () => void;
}

export function ResetPasswordForm({ token, email, onSuccess }: Props) {
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errors, setErrors] = useState<ApiError | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors(null);
    setLoading(true);
    try {
      const msg = await authService.resetPassword({
        token,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      setMessage(msg);
      onSuccess?.();
    } catch (err) {
      setErrors(extractApiError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Reset password</h2>

      {message        && <p className="success-banner">{message}</p>}
      {errors?.message && <p className="error-banner">{errors.message}</p>}

      <label>
        New Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
        {errors?.errors?.password && (
          <span className="field-error">{errors.errors.password[0]}</span>
        )}
      </label>

      <label>
        Confirm Password
        <input
          type="password"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
          autoComplete="new-password"
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Resetting…" : "Reset password"}
      </button>
    </form>
  );
}


// ============================================================
// auth/ChangePasswordForm.tsx
// ============================================================
import React, { useState } from "react";
import { authService, extractApiError } from "./authService";
import type { ApiError } from "./types";

export function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errors, setErrors] = useState<ApiError | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors(null);
    setMessage(null);
    setLoading(true);
    try {
      const msg = await authService.changePassword({
        current_password: currentPassword,
        password,
        password_confirmation: passwordConfirmation,
      });
      setMessage(msg);
      setCurrentPassword("");
      setPassword("");
      setPasswordConfirmation("");
    } catch (err) {
      setErrors(extractApiError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Change password</h2>

      {message         && <p className="success-banner">{message}</p>}
      {errors?.message  && <p className="error-banner">{errors.message}</p>}

      <label>
        Current Password
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        {errors?.errors?.current_password && (
          <span className="field-error">{errors.errors.current_password[0]}</span>
        )}
      </label>

      <label>
        New Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
        {errors?.errors?.password && (
          <span className="field-error">{errors.errors.password[0]}</span>
        )}
      </label>

      <label>
        Confirm New Password
        <input
          type="password"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
          autoComplete="new-password"
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}


// ============================================================
// auth/ProtectedRoute.tsx
// ============================================================
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

interface Props {
  /** Redirect unauthed users here (default: /login) */
  redirectTo?: string;
  /** Require verified email */
  requireVerified?: boolean;
}

export function ProtectedRoute({
  redirectTo = "/login",
  requireVerified = false,
}: Props) {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) return <div>Loading…</div>;

  if (!isAuthenticated) return <Navigate to={redirectTo} replace />;

  if (requireVerified && !user?.email_verified) {
    return <Navigate to="/verify-email" replace />;
  }

  return <Outlet />;
}


// ============================================================
// App.tsx  –  Minimal wiring example
// ============================================================
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import { LoginForm } from "./auth/LoginForm";
import { RegisterForm } from "./auth/RegisterForm";
import { ForgotPasswordForm } from "./auth/ForgotPasswordForm";
import { ResetPasswordForm } from "./auth/ResetPasswordForm";
import { ChangePasswordForm } from "./auth/ChangePasswordForm";

function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
      <button onClick={logout}>Log out</button>
      <ChangePasswordForm />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login"           element={<LoginForm onSuccess={() => location.replace("/dashboard")} />} />
          <Route path="/register"        element={<RegisterForm onSuccess={() => location.replace("/dashboard")} />} />
          <Route path="/forgot-password" element={<ForgotPasswordForm />} />
          <Route path="/reset-password"  element={<ResetPasswordForm token={new URLSearchParams(location.search).get("token") ?? ""} email={new URLSearchParams(location.search).get("email") ?? ""} />} />

          {/* Protected */}
          <Route element={<ProtectedRoute requireVerified />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}