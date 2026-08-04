import { matchPath } from "react-router-dom";

import { paths, routes } from "./paths";

describe("paths", () => {
  it("builds the dynamic paths", () => {
    expect(paths.profile("alice")).toBe("/profile/alice");
    expect(paths.article("how-to-build-webapps")).toBe("/how-to-build-webapps");
  });

  it("returns the static paths unchanged", () => {
    expect(paths.home()).toBe("/");
    expect(paths.login()).toBe("/login");
    expect(paths.register()).toBe("/register");
    expect(paths.logout()).toBe("/logout");
    expect(paths.settings()).toBe("/settings");
    expect(paths.editor()).toBe("/editor");
  });

  describe.each([
    ["home", paths.home(), routes.home],
    ["login", paths.login(), routes.login],
    ["register", paths.register(), routes.register],
    ["logout", paths.logout(), routes.logout],
    ["settings", paths.settings(), routes.settings],
    ["editor", paths.editor(), routes.editor],
    ["profile", paths.profile("alice"), routes.profile],
    ["article", paths.article("some-slug"), routes.article],
  ])("%s", (_name, built, pattern) => {
    it("builds a path its own route pattern matches", () => {
      expect(matchPath(built, { path: pattern, exact: true })).not.toBeNull();
    });
  });

  it("gives back the value it was handed", () => {
    const match = matchPath<{ username: string }>(paths.profile("alice"), {
      path: routes.profile,
      exact: true,
    });

    expect(match?.params.username).toBe("alice");
  });

  it("percent-encodes characters that would otherwise change the url structure", () => {
    expect(paths.profile("a/b")).toBe("/profile/a%2Fb");
    expect(paths.profile("anna nowak")).toBe("/profile/anna%20nowak");
  });

  it("keeps the article route as a single segment, which is why it is the catch-all", () => {
    expect(matchPath("/login", { path: routes.article, exact: true })).not.toBeNull();
  });
});
