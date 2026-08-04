import { request } from "api/client";
import { GetArticlesParams, MultipleArticlesResponse, SingleArticleResponse } from "api/types";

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

export async function getArticle(slug: string, token?: string | null) {
  const response = await request<SingleArticleResponse>(`/articles/${encodeURIComponent(slug)}`, { token });
  return response.article;
}

export async function favoriteArticle(slug: string, token: string) {
  const response = await request<SingleArticleResponse>(`/articles/${encodeURIComponent(slug)}/favorite`, {
    method: "POST",
    token,
  });
  return response.article;
}

export async function unfavoriteArticle(slug: string, token: string) {
  const response = await request<SingleArticleResponse>(`/articles/${encodeURIComponent(slug)}/favorite`, {
    method: "DELETE",
    token,
  });
  return response.article;
}
