import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Article } from "api/types";
import { useAuth } from "modules/auth/AuthContext";

import { favoriteArticle, unfavoriteArticle } from "../api";
import { articleKeys } from "../queryKeys";

export function useToggleFavorite() {
  const queryClient = useQueryClient();
  const { token } = useAuth();

  return useMutation({
    mutationFn: (article: Article) => {
      if (token === null) {
        throw new Error("Cannot change a favourite without a session");
      }

      return article.favorited ? unfavoriteArticle(article.slug, token) : favoriteArticle(article.slug, token);
    },
    onSuccess: updated => {
      queryClient.setQueryData(articleKeys.detail(updated.slug), updated);
      queryClient.invalidateQueries({ queryKey: articleKeys.all });
    },
  });
}
