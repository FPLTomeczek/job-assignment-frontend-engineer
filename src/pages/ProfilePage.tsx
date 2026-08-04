import { useParams } from "react-router-dom";

import Avatar from "components/Avatar";
import Layout from "components/Layout";
import ArticleFeed from "modules/articles/components/ArticleFeed";
import { useAuth } from "modules/auth/AuthContext";
import FollowButton from "modules/profiles/components/FollowButton";
import { useProfile } from "modules/profiles/hooks/useProfile";

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const query = useProfile(username);
  const { user } = useAuth();

  if (query.isLoading) {
    return (
      <Layout>
        <div className="profile-page">
          <div className="container">Loading profile...</div>
        </div>
      </Layout>
    );
  }

  if (query.isError) {
    return (
      <Layout>
        <div className="profile-page">
          <div className="container">
            Could not load this profile. {query.error instanceof Error ? query.error.message : ""}
          </div>
        </div>
      </Layout>
    );
  }

  const profile = query.data;

  return (
    <Layout>
      <div className="profile-page">
        <div className="user-info">
          <div className="container">
            <div className="row">
              <div className="col-xs-12 col-md-10 offset-md-1">
                <Avatar image={profile.image} username={profile.username} className="user-img" />
                <h4>{profile.username}</h4>
                {profile.bio && <p>{profile.bio}</p>}
                {user?.username !== profile.username && (
                  <FollowButton profile={profile} className="action-btn" />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-xs-12 col-md-10 offset-md-1">
              <div className="articles-toggle">
                <ul className="nav nav-pills outline-active">
                  <li className="nav-item">
                    <span className="nav-link active">My Articles</span>
                  </li>
                  <li className="nav-item">
                    <span className="nav-link disabled">Favorited Articles</span>
                  </li>
                </ul>
              </div>

              <ArticleFeed params={{ author: profile.username }} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
