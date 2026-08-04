# Notes

## Running it

The instructions in `README.md` still apply. Four things are worth knowing on
top of them.

**Use `npm`, not `yarn`.** The repository ships `package-lock.json`, there is no
`yarn.lock`, and the `Dockerfile` runs `npm ci`. The README's script section
says `yarn`; it came with the skeleton.

**Start the backend first**, or every page renders its error state:

```
docker-compose up -d
docker-compose run --rm api npm run db:reset
```

The API answers on `http://localhost:3000/api`. There is nothing at
`http://localhost:3000/` itself — it is a JSON API and the root is not a route,
so try `http://localhost:3000/api/articles` if you want to poke at it. The
container also reports `unhealthy` permanently, which is a false alarm; see
below.

**If you add dependencies, use `npx -p npm@8 npm install`.** The npm bundled
with the pinned Node 14.17.3 is version 6, which rewrites `package-lock.json`
down to lockfile version 1 — an 18,000-line diff unrelated to whatever you were
installing.

`npm run generate:api-types` regenerates `src/api/schema.generated.ts` from
`docs/schema/swagger.json`. Its output is committed, so neither the Docker build
nor a fresh clone needs to run it.

## What is implemented

All five pages the assignment lists: the article list, the article, the author
profile, sign in and sign out. Favouriting and following work, persist, and show
their state for the signed-in user. Avatars fall back to a placeholder.

## What is deliberately not implemented

### The follower count cannot be built at all

The assignment asks for a follow button **with a followers count**, twice —
README lines 38 and 49. The API cannot supply that number, and it cannot be
derived either.

- `Profile` has exactly four fields: `username`, `bio`, `image`, `following`.
- `following` is a boolean **relative to the requesting user**, not a property
  of the profile. Two users asking about the same profile get different answers.
- The only integer fields in the entire schema are `favoritesCount` on `Article`
  and `articlesCount` on the list response.
- There are twelve paths in total, and none of them enumerates followers.

**Suggested fix on the API side:** add `followersCount` to the `Profile` model.

The favourite counts the assignment also asks for *are* shown, because `Article`
really does carry `favoritesCount`.

### Left out because the assignment says to ignore it

Tags, the comment section, and user registration. The markup is kept as static
templates so the pages still match the design.

The editor and settings pages were never in scope; their skeleton templates are
untouched and still carry their original navbar and footer, rather than the
shared `Layout` the implemented pages use. 

## Where the schema and the running API disagree

Both were verified against the container, not assumed.

**Error responses.** The schema documents every failure as a `422` carrying
`GenericErrorModel`, shaped `{errors: {body: string[]}}`. The API returns
neither that status nor that shape:

```
401 -> {"message":"Unauthorized"}
404 -> {"message":"Not Found"}
400 -> {"message":"Bad Request", "errors":[...express-validator...]}
```

Checked across seven failure cases. `GenericErrorModel` is generated but never
used. Nothing in the app reads an error body — the message is identical to the
HTTP status text in every case, so there is nothing to gain by parsing it.

**The `Authorization` header.** The schema writes the value as
`Token: xxxxxx.yyyyyyy.zzzzzz`, with a colon. The API wants `Token <jwt>`
without one. This is the single reason the generated HTTP client was not
adopted — the transport layer is hand-written so this stays under our control.

**Nullability.** `bio` and `image` are declared as required, non-nullable
strings. The database columns are in fact nullable and both seeded profiles
store `NULL` for `image`, but the API normalises that to `""` on the way out.
The schema is therefore right about the response and misleading about the
meaning: absence arrives as an empty string, so `!image` is the correct test and
`image === null` would never fire.

**A broken healthcheck.** The API image reports `unhealthy` permanently. Its
healthcheck runs `curl --head --fail http://localhost:3000/healthcheck`, and
`curl` is not installed in the container — every probe exits with
`/bin/sh: curl: not found`. The API itself is fine; the check measures whether
curl exists.

**The Docker build was broken as delivered.** `.dockerignore` excludes
everything and re-includes a whitelist, and `.eslintrc.json` was not on it — so
the config never reached the image. `react-scripts build` runs ESLint, and
without that config ESLint falls back to a parser that handles type annotations
but not `as` or `readonly`, so the build failed on six files out of forty-two
with "Syntax error: Unexpected token". It looked like a broken TypeScript setup
rather than a missing lint config, and it only reproduced inside the image —
`npm run build` on the host was fine throughout. Fixed by adding
`!.eslintrc.json` to the whitelist. `docker build` and `docker run` now work as
the assignment describes.

**A dead stylesheet.** `//demo.productionready.io/main.css`, referenced by the
skeleton's `index.html`, returns `404`, so the app rendered completely unstyled.
The original theme is vendored into `public/main.css` — Bootstrap v4.0.0-alpha.2
plus the Conduit overrides, recovered from a 2021-12-30 archive snapshot
matching the vintage of the pinned dependencies. Every `url()` inside is an
inline `data:` URI, so it needs no network access. The stylesheet the current
RealWorld demo serves was rejected as a replacement: it is a purged build for a
different application (230 rules against 1395, and 3 of the 70 `-xs-` utility
classes this markup needs) and declares different fonts.

## Decisions worth explaining

**Contract types are generated, not transcribed.** `npm run generate:api-types`
produces `src/api/schema.generated.ts` from `docs/schema/swagger.json`. The
schema is the backend's published contract, and hand-copying it lets the
frontend's assumptions leak into someone else's declaration. Only the transport
layer is hand-written, for the header reason above.

**The token lives in `localStorage`.** The API is token-based with no cookie
flow — it returns the JWT in the response body and expects it in a header — so
the frontend has to hold it somewhere JavaScript can read, which means an XSS
would expose it. The robust fix is a `httpOnly`, `SameSite` cookie plus a
refresh token, and that requires a backend change. Marked with a `TODO`.

**Only the token is persisted, never the user.** The JWT expires 30 minutes
after issue — visible in its own payload, `exp - iat = 1800`. A stored user
object would let the app render a signed-in header backed by a dead token, so
the user is fetched from `/user` on startup instead and a `401` from that call
is how a stale session is detected.

**One lint rule is switched off.** `@typescript-eslint/explicit-module-boundary-types`
targets library boundaries, where an exported signature documents the contract
for outside consumers. A React component's return type is inferred exactly, so
annotating it repeats what the compiler already knows and forces
`JSX.Element | null` on every component with a guard. The skeleton itself
violated the rule in seven files; with it off the whole tree builds warning-free.
This is the only change to the supplied configuration.
