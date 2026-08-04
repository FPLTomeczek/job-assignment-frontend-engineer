import { useQuery } from "@tanstack/react-query";

import { useAuth } from "modules/auth/AuthContext";

import { getArticle } from "../api";
import { articleKeys } from "../queryKeys";

export function useArticle(slug: string) {
  const { token } = useAuth();

  return useQuery({
    queryKey: articleKeys.detail(slug),
    queryFn: () => getArticle(slug, token),
  });
}
