import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter as Router, Switch, Route } from "react-router-dom";

import ArticleListPage from "pages/ArticleListPage";
import { routes } from "paths";

import Article from "./Article";
import Editor from "./Editor";
import LoginRegister from "./LoginRegister";
import Logout from "./Logout";
import Profile from "./Profile";
import Settings from "./Settings";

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
          <Route path={routes.editor} exact component={Editor} />
          <Route path={routes.editorArticle} exact component={Editor} />
          <Route path={routes.login} exact component={LoginRegister} />
          <Route path={routes.logout} exact component={Logout} />
          <Route path={routes.profile} exact component={Profile} />
          <Route path={routes.profileFavorites} exact component={Profile} />
          <Route path={routes.register} exact component={LoginRegister} />
          <Route path={routes.settings} exact component={Settings} />
          <Route path={routes.article} exact component={Article} />
          <Route path={routes.home} component={ArticleListPage} />
        </Switch>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
