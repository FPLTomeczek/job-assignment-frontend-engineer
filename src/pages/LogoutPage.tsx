import { useEffect } from "react";
import { Redirect } from "react-router-dom";

import { useAuth } from "modules/auth/AuthContext";
import { paths } from "paths";

export default function LogoutPage() {
  const { logout } = useAuth();

  useEffect(() => {
    logout();
  }, [logout]);

  return <Redirect to={paths.home()} />;
}
