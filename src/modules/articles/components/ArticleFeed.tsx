import { ListArticlesParams } from "../api";
import { useArticles } from "../hooks/useArticles";

import ArticlePreview from "./ArticlePreview";

interface ArticleFeedProps {
  params?: ListArticlesParams;
}

export default function ArticleFeed({ params }: ArticleFeedProps) {
  const query = useArticles(params);

  if (query.isLoading) {
    return <div className="article-preview">Loading articles...</div>;
  }

  if (query.isError) {
    return (
      <div className="article-preview">
        Could not load articles. {query.error instanceof Error ? query.error.message : ""}
      </div>
    );
  }

  if (query.data.articles.length === 0) {
    return <div className="article-preview">No articles are here... yet.</div>;
  }

  return (
    <>
      {query.data.articles.map(article => (
        <ArticlePreview key={article.slug} article={article} />
      ))}
    </>
  );
}
