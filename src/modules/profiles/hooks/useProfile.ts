import { useQuery } from "@tanstack/react-query";

import { useAuth } from "modules/auth/AuthContext";

import { getProfile } from "../api";
import { profileKeys } from "../queryKeys";

export function useProfile(username: string) {
  const { token } = useAuth();

  return useQuery({
    queryKey: profileKeys.detail(username),
    queryFn: () => getProfile(username, token),
  });
}
