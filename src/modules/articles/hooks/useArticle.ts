import { useQuery } from "@tanstack/react-query";

import { getArticle } from "../api";
import { articleKeys } from "../queryKeys";

export function useArticle(slug: string) {
  return useQuery({
    queryKey: articleKeys.detail(slug),
    queryFn: () => getArticle(slug),
  });
}
