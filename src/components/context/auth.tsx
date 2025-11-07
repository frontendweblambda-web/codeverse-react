import type { Signup } from "@/core/schema/auth";
import { authService } from "@/services/auth.service";
import type { AuthResponse, Tokens, User } from "@/types/auth";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type AuthState = {
  isAuth: boolean;
  user: User | null;
  tokens: Tokens;
  redirectTo: string;
};

type AuthContextState = {
  auth: AuthState;
  login: (values: ReturnType<typeof authService.initLogin>) => Promise<void>;
  signup: (values: Signup) => Promise<Pick<AuthResponse, "user"> | undefined>;
  checkAuth?: () => void;
  logout?: () => void;
};

const AuthContext = createContext<AuthContextState | undefined>(undefined);
type AuthProviderProps = React.PropsWithChildren;
let timer: ReturnType<typeof setTimeout> | null = null;

/**
 * Auth provider
 * @param param0
 * @returns
 */
export default function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    redirectTo: "/",
    isAuth: false,
    user: null,
    tokens: { accessToken: "", refreshToken: "" },
  });

  const autoLogout = (time: number) => {
    timer = setTimeout(logout, time);
  };
  const logout = () => {
    clearTimeout(timer!);
    localStorage.clear();
    setState((prev) => ({
      ...prev,
      isAuth: false,
      user: null,
      tokens: { accessToken: "", refreshToken: "" },
    }));
  };

  const checkAuth = () => {
    const expiresAt = new Date(localStorage.getItem("expiresAt")!);
    const accessToken = localStorage.getItem("accessToken")!;
    const refreshToken = localStorage.getItem("refreshToken")!;
    const user = JSON.parse(localStorage.getItem("user")!);
    const now = new Date(Date.now());
    if (!accessToken || now > expiresAt) return logout();
    autoLogout(expiresAt.getTime() - now.getTime());
    setState((prev) => ({
      ...prev,
      isAuth: !!accessToken,
      tokens: { accessToken, refreshToken },
      user: user as unknown as User,
    }));
  };
  /**
   * Login
   * @param values
   * @returns
   */
  const login = useCallback(
    async (values: ReturnType<typeof authService.initLogin>) => {
      try {
        console.log("HI login hit");
        const response = await authService.login(values);
        const { expiresAt, tokens, user } = response.data.data;

        const timeUntilExpiry = new Date(expiresAt).getTime() - Date.now();
        autoLogout(timeUntilExpiry);

        localStorage.setItem("accessToken", tokens.accessToken);
        localStorage.setItem("refreshToken", tokens.refreshToken);
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("expiresAt", new Date(expiresAt).toISOString());

        // const roles = user.roles.map(({name})=>name).some((name)=>[])
        setState({
          isAuth: true,
          user,
          tokens,
          redirectTo: "/",
        });
      } catch (error) {
        console.error("Login failed", error);
        throw error;
      }
    },
    []
  );

  const signup = useCallback(async (values: Signup) => {
    try {
      const response = await authService.signup(values);
      return response.data.data;
    } catch (error) {
      console.error("Registration failed", error);
      throw error;
    }
  }, []);

  const value = useMemo(
    () => ({
      auth: state,
      login,
      checkAuth,
      logout,
      signup,
    }),
    [state, login, checkAuth, logout, signup]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth hook must be wrapped in AuthProvider");
  return context;
}
