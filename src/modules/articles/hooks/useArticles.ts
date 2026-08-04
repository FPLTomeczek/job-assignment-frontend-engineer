import { useQuery } from "@tanstack/react-query";

import { useAuth } from "modules/auth/AuthContext";

import { listArticles, ListArticlesParams } from "../api";
import { articleKeys } from "../queryKeys";

export function useArticles(params: ListArticlesParams = {}) {
  const { token } = useAuth();

  return useQuery({
    queryKey: articleKeys.list(params),
    queryFn: () => listArticles({ ...params, token }),
  });
}
