import { Link } from "react-router-dom";

import { Article } from "api/types";
import Avatar from "components/Avatar";
import FollowButton from "modules/profiles/components/FollowButton";
import { paths } from "paths";

import ArticleDate from "./ArticleDate";
import FavoriteButton from "./FavoriteButton";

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
      <FollowButton profile={author} />
      &nbsp;&nbsp;
      <FavoriteButton article={article} variant="full" />
    </div>
  );
}
