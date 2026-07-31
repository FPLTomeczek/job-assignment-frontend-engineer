import { useParams } from "react-router-dom";

import Layout from "components/Layout";
import ArticleContent from "modules/articles/components/ArticleContent";
import ArticleAuthorBar from "modules/articles/components/ArticleAuthorBar";
import { useArticle } from "modules/articles/hooks/useArticle";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const query = useArticle(slug);

  if (query.isLoading) {
    return (
      <Layout>
        <div className="article-page">
          <div className="container page">Loading article...</div>
        </div>
      </Layout>
    );
  }

  if (query.isError) {
    return (
      <Layout>
        <div className="article-page">
          <div className="container page">
            Could not load this article. {query.error instanceof Error ? query.error.message : ""}
          </div>
        </div>
      </Layout>
    );
  }

  const article = query.data;

  return (
    <Layout>
      <div className="article-page">
        <div className="banner">
          <div className="container">
            <h1>{article.title}</h1>

            <ArticleAuthorBar article={article} />
          </div>
        </div>

        <div className="container page">
          <div className="row article-content">
            <div className="col-md-12">
              <ArticleContent body={article.body} />
            </div>
          </div>

          <hr />

          <div className="article-actions">
            <ArticleAuthorBar article={article} />
          </div>

          <div className="row">
            <div className="col-xs-12 col-md-8 offset-md-2">
              <form className="card comment-form">
                <div className="card-block">
                  <textarea className="form-control" placeholder="Write a comment..." rows={3} />
                </div>
                <div className="card-footer">
                  <img src="http://i.imgur.com/Qr71crq.jpg" className="comment-author-img" alt="" />
                  <button className="btn btn-sm btn-primary" type="button" disabled>
                    Post Comment
                  </button>
                </div>
              </form>

              <div className="card">
                <div className="card-block">
                  <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                </div>
                <div className="card-footer">
                  <span className="comment-author">
                    <img src="http://i.imgur.com/Qr71crq.jpg" className="comment-author-img" alt="" />
                  </span>
                  &nbsp;
                  <span className="comment-author">Jacob Schmidt</span>
                  <span className="date-posted">Dec 29th</span>
                </div>
              </div>

              <div className="card">
                <div className="card-block">
                  <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                </div>
                <div className="card-footer">
                  <span className="comment-author">
                    <img src="http://i.imgur.com/Qr71crq.jpg" className="comment-author-img" alt="" />
                  </span>
                  &nbsp;
                  <span className="comment-author">Jacob Schmidt</span>
                  <span className="date-posted">Dec 29th</span>
                  <span className="mod-options">
                    <i className="ion-edit" />
                    <i className="ion-trash-a" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
