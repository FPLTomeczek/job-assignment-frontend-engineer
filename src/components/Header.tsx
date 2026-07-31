import { Link, NavLink } from "react-router-dom";

import { paths } from "paths";

export default function Header() {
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
        </ul>
      </div>
    </nav>
  );
}
