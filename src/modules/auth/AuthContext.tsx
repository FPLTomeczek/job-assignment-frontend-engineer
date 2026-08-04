import { QueryClient, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";

import { ApiError } from "api/client";
import { User } from "api/types";

import { getCurrentUser, login as loginRequest } from "./api";
import { authKeys } from "./queryKeys";
import { clearToken, readToken, writeToken } from "./tokenStorage";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function invalidateEverythingButTheSession(queryClient: QueryClient) {
  queryClient.invalidateQueries({
    predicate: query => query.queryKey[0] !== authKeys.all[0],
  });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(readToken);

  const userQuery = useQuery({
    queryKey: authKeys.currentUser(),
    queryFn: () => getCurrentUser(token as string),
    enabled: token !== null,
    retry: false,
    onError: (error: unknown) => {
      if (error instanceof ApiError && error.status === 401) {
        clearToken();
        setToken(null);
      }
    },
  });

  const login = useCallback(
    async (email: string, password: string) => {
      const user = await loginRequest(email, password);
      writeToken(user.token);
      setToken(user.token);
      queryClient.setQueryData(authKeys.currentUser(), user);
      invalidateEverythingButTheSession(queryClient);
    },
    [queryClient]
  );

  const logout = useCallback(() => {
    clearToken();
    setToken(null);
    queryClient.removeQueries({ queryKey: authKeys.all });
    invalidateEverythingButTheSession(queryClient);
  }, [queryClient]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: userQuery.data ?? null,
      token,
      isAuthenticated: token !== null && userQuery.data !== undefined,
      login,
      logout,
    }),
    [userQuery.data, token, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);

  if (value === null) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return value;
}
