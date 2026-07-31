import { request } from "api/client";
import { GetArticlesParams, MultipleArticlesResponse } from "api/types";

export interface ListArticlesParams extends GetArticlesParams {
  token?: string | null;
}

function toQueryString(query: GetArticlesParams) {
  const pairs = Object.entries(query)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`);

  return pairs.length === 0 ? "" : `?${pairs.join("&")}`;
}

export async function listArticles({ token, ...query }: ListArticlesParams = {}) {
  return request<MultipleArticlesResponse>(`/articles${toQueryString(query)}`, { token });
}
