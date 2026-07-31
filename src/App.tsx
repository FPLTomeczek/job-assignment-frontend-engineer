import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter as Router, Switch, Route } from "react-router-dom";

import ArticleListPage from "pages/ArticleListPage";
import ArticlePage from "pages/ArticlePage";
import EditorPage from "pages/EditorPage";
import LoginRegisterPage from "pages/LoginRegisterPage";
import LogoutPage from "pages/LogoutPage";
import ProfilePage from "pages/ProfilePage";
import SettingsPage from "pages/SettingsPage";
import { routes } from "paths";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Switch>
          <Route path={routes.editor} exact component={EditorPage} />
          <Route path={routes.editorArticle} exact component={EditorPage} />
          <Route path={routes.login} exact component={LoginRegisterPage} />
          <Route path={routes.logout} exact component={LogoutPage} />
          <Route path={routes.profile} exact component={ProfilePage} />
          <Route path={routes.profileFavorites} exact component={ProfilePage} />
          <Route path={routes.register} exact component={LoginRegisterPage} />
          <Route path={routes.settings} exact component={SettingsPage} />
          <Route path={routes.article} exact component={ArticlePage} />
          <Route path={routes.home} component={ArticleListPage} />
        </Switch>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
