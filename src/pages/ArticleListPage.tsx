import Layout from "components/Layout";
import ArticleFeed from "modules/articles/components/ArticleFeed";
import { POPULAR_TAGS } from "modules/articles/constants";

export default function ArticleListPage() {
  return (
    <Layout>
      <div className="home-page">
        <div className="banner">
          <div className="container">
            <h1 className="logo-font">conduit</h1>
            <p>A place to share your knowledge.</p>
          </div>
        </div>

        <div className="container page">
          <div className="row">
            <div className="col-md-9">
              <div className="feed-toggle">
                <ul className="nav nav-pills outline-active">
                  <li className="nav-item">
                    <span className="nav-link disabled">Your Feed</span>
                  </li>
                  <li className="nav-item">
                    <span className="nav-link active">Global Feed</span>
                  </li>
                </ul>
              </div>

              <ArticleFeed />
            </div>

            <div className="col-md-3">
              <div className="sidebar">
                <p>Popular Tags</p>

                <div className="tag-list">
                  {POPULAR_TAGS.map(tag => (
                    <span key={tag} className="tag-pill tag-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
