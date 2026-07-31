import { useQuery } from "@tanstack/react-query";

import { listArticles, ListArticlesParams } from "../api";
import { articleKeys } from "../queryKeys";

export function useArticles(params: ListArticlesParams = {}) {
  return useQuery({
    queryKey: articleKeys.list(params),
    queryFn: () => listArticles(params),
  });
}
