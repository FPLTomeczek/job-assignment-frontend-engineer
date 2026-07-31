import { ListArticlesParams } from "./api";

export const articleKeys = {
  all: ["articles"] as const,
  list: (params: ListArticlesParams) => [...articleKeys.all, "list", params] as const,
  detail: (slug: string) => [...articleKeys.all, "detail", slug] as const,
};
