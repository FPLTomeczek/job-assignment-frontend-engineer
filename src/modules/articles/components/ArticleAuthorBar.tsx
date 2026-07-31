import { Link } from "react-router-dom";

import { Article } from "api/types";
import Avatar from "components/Avatar";
import { paths } from "paths";

import ArticleDate from "./ArticleDate";

interface ArticleAuthorBarProps {
  article: Article;
}

export default function ArticleAuthorBar({ article }: ArticleAuthorBarProps) {
  const { author } = article;
  const profilePath = paths.profile(author.username);

  return (
    <div className="article-meta">
      <Link to={profilePath}>
        <Avatar image={author.image} username={author.username} />
      </Link>
      <div className="info">
        <Link to={profilePath} className="author">
          {author.username}
        </Link>
        <ArticleDate value={article.createdAt} />
      </div>
      <button className="btn btn-sm btn-outline-secondary" type="button" disabled>
        <i className="ion-plus-round" />
        &nbsp; Follow {author.username}
      </button>
      &nbsp;&nbsp;
      <button className="btn btn-sm btn-outline-primary" type="button" disabled>
        <i className="ion-heart" />
        &nbsp; Favorite Post <span className="counter">({article.favoritesCount})</span>
      </button>
    </div>
  );
}
