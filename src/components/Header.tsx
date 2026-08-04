import { Link, NavLink } from "react-router-dom";

import { User } from "api/types";
import { useAuth } from "modules/auth/AuthContext";
import { paths } from "paths";

import Avatar from "./Avatar";

export default function Header() {
  const { user } = useAuth();

  return (
    <nav className="navbar navbar-light">
      <div className="container">
        <Link className="navbar-brand" to={paths.home()}>
          conduit
        </Link>
        <ul className="nav navbar-nav pull-xs-right">
          <li className="nav-item">
            <NavLink className="nav-link" activeClassName="active" to={paths.home()} exact>
              Home
            </NavLink>
          </li>
          {user === null ? <SignedOutLinks /> : <SignedInLinks user={user} />}
        </ul>
      </div>
    </nav>
  );
}

function SignedOutLinks() {
  return (
    <>
      <li className="nav-item">
        <NavLink className="nav-link" activeClassName="active" to={paths.login()}>
          Sign in
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" activeClassName="active" to={paths.register()}>
          Sign up
        </NavLink>
      </li>
    </>
  );
}

function SignedInLinks({ user }: { user: User }) {
  return (
    <>
      <li className="nav-item">
        <NavLink className="nav-link" activeClassName="active" to={paths.editor()}>
          <i className="ion-compose" />
          &nbsp;New Article
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" activeClassName="active" to={paths.settings()}>
          <i className="ion-gear-a" />
          &nbsp;Settings
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" activeClassName="active" to={paths.profile(user.username)}>
          <Avatar image={user.image} username={user.username} className="user-pic" />
          {user.username}
        </NavLink>
      </li>
    </>
  );
}