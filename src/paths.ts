import { generatePath } from "react-router-dom";

export const routes = {
  home: "/",
  login: "/login",
  register: "/register",
  logout: "/logout",
  settings: "/settings",
  editor: "/editor",
  editorArticle: "/editor/:slug",
  profile: "/profile/:username",
  profileFavorites: "/profile/:username/favorites",
  article: "/:slug",
} as const;

export const paths = {
  home: () => routes.home,
  login: () => routes.login,
  register: () => routes.register,
  logout: () => routes.logout,
  settings: () => routes.settings,
  editor: () => routes.editor,
  profile: (username: string) => generatePath(routes.profile, { username }),
  article: (slug: string) => generatePath(routes.article, { slug }),
};
