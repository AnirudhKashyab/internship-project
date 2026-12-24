import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface AuthUser {
  email: string;
  name: string;
  role: string;
  loggedInAt: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, remember: boolean) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

export const DEMO_CREDENTIALS = {
  email: 'demo@foursepcm.com',
  password: 'FoursEPCM@2026',
};

const STORAGE_KEY = 'fours_epcm_portal_session_v1';

const AuthContext = createContext<AuthContextValue | null>(null);

function deriveDisplayName(email: string): string {
  const local = email.split('@')[0] || 'Guest';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setUser(readStoredUser());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const login = useCallback(async (email: string, password: string, remember: boolean) => {
    const cleanEmail = email.trim().toLowerCase();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (!emailValid) {
      return { ok: false, error: 'Please enter a valid work email address.' };
    }
    if (password.trim().length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }

    // Subtle simulated handshake delay for refined UX feedback
    await new Promise((resolve) => setTimeout(resolve, 650));

    const isDemo =
      cleanEmail === DEMO_CREDENTIALS.email.toLowerCase() &&
      password === DEMO_CREDENTIALS.password;

    const nextUser: AuthUser = {
      email: cleanEmail,
      name: isDemo ? 'Project Reviewer' : deriveDisplayName(cleanEmail),
      role: isDemo ? 'Demo Portal Access' : 'Authorized Visitor',
      loggedInAt: new Date().toISOString(),
    };

    try {
      const serialized = JSON.stringify(nextUser);
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      if (remember) {
        localStorage.setItem(STORAGE_KEY, serialized);
      } else {
        sessionStorage.setItem(STORAGE_KEY, serialized);
      }
    } catch {
      // Storage unavailable — continue in memory
    }

    setUser(nextUser);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
