import { useQuery } from "@tanstack/react-query";

import { getProfile } from "../api";
import { profileKeys } from "../queryKeys";

export function useProfile(username: string) {
  return useQuery({
    queryKey: profileKeys.detail(username),
    queryFn: () => getProfile(username),
  });
}
