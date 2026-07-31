import { Link } from "react-router-dom";

import { Article } from "api/types";
import Avatar from "components/Avatar";
import { paths } from "paths";

import ArticleDate from "./ArticleDate";

interface ArticlePreviewProps {
  article: Article;
}

export default function ArticlePreview({ article }: ArticlePreviewProps) {
  const { author } = article;
  const profilePath = paths.profile(author.username);

  return (
    <div className="article-preview">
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
        <button className="btn btn-outline-primary btn-sm pull-xs-right" type="button" disabled>
          <i className="ion-heart" /> {article.favoritesCount}
        </button>
      </div>
      <Link to={paths.article(article.slug)} className="preview-link">
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <span>Read more...</span>
      </Link>
    </div>
  );
}
