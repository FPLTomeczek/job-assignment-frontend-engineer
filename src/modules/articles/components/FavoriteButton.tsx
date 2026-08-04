import { useHistory } from "react-router-dom";

import { Article } from "api/types";
import { useAuth } from "modules/auth/AuthContext";
import { paths } from "paths";

import { useToggleFavorite } from "../hooks/useToggleFavorite";

interface FavoriteButtonProps {
  article: Article;
  variant: "compact" | "full";
}

export default function FavoriteButton({ article, variant }: FavoriteButtonProps) {
  const { isAuthenticated } = useAuth();
  const history = useHistory();
  const toggleFavorite = useToggleFavorite();

  function handleClick() {
    if (!isAuthenticated) {
      history.push(paths.login());
      return;
    }

    toggleFavorite.mutate(article);
  }

  const emphasis = article.favorited ? "btn-primary" : "btn-outline-primary";
  const className = variant === "compact" ? `btn ${emphasis} btn-sm pull-xs-right` : `btn btn-sm ${emphasis}`;

  const inFlight = toggleFavorite.isPending;

  return (
    <button
      className={className}
      type="button"
      onClick={handleClick}
      disabled={inFlight}
      aria-pressed={article.favorited}
    >
      <i className="ion-heart" />
      {variant === "compact" ? (
        <> {article.favoritesCount}</>
      ) : (
        <>
          &nbsp; {article.favorited ? "Unfavorite" : "Favorite"} Post{" "}
          <span className="counter">({article.favoritesCount})</span>
        </>
      )}
    </button>
  );
}
