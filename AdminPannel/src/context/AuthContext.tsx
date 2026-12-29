import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import API from "../api/api";

export interface AdminUser {
  email: string;
  role: string;
}

interface AuthContextValue {
  admin: AdminUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const { data } = await API.get("/admin/auth/me");
      if (data?.success && data?.admin) {
        setAdmin(data.admin);
      } else {
        setAdmin(null);
      }
    } catch {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const { data } = await API.post("/admin/auth/login", { email, password });
      if (data?.success && data?.admin) {
        setAdmin(data.admin);
        return { ok: true };
      }
      return { ok: false, message: data?.message || "Invalid email or password." };
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      return {
        ok: false,
        message:
          axiosErr?.response?.data?.message ||
          "Unable to sign in. Please check your credentials and try again.",
      };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await API.post("/admin/auth/logout");
    } finally {
      setAdmin(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
