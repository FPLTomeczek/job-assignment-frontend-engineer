import { useQuery } from "@tanstack/react-query";

import { listArticles, ListArticlesParams } from "../api";

export const articleKeys = {
  all: ["articles"] as const,
  list: (params: ListArticlesParams) => [...articleKeys.all, "list", params] as const,
};

export function useArticles(params: ListArticlesParams = {}) {
  return useQuery({
    queryKey: articleKeys.list(params),
    queryFn: () => listArticles(params),
  });
}
