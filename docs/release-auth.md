# Release auth

Publishing to npm is the one part of this repo that can fail for a reason outside
the code. This is the runbook for that failure.

## What the pipeline does

`release.yml` runs on every push to `main`. It either opens the version PR (when
there are pending changesets) or publishes whatever version is not yet on the
registry. Publishing authenticates with the `NPM_TOKEN` repository secret.

Two things now guard it:

- **Preflight.** Before changesets runs, the workflow checks whether this push
  publishes, and if it does, that the token authenticates. A dead token fails in
  seconds with the cause in the annotation, not as a bare `E404` from deep inside
  changesets.
- **Weekly health check.** `npm-auth-health.yml` runs Monday 06:00 IST, tests the
  token and the ownership of every publishable package, and opens an issue titled
  "npm publish credentials are broken" if anything is wrong. It closes that issue
  again once publishing works.

## The failure this was written for

```
npm error code E404
npm error 404 Not Found - PUT https://registry.npmjs.org/@paalstack%2freact-ui
```

For a scoped package that already exists, npm answers **404**, not 401 or 403,
when the token cannot publish to it. So this reads like a missing package and is
almost always a dead credential: expired, revoked, minted without write access to
`@paalstack`, or belonging to an account that lost ownership.

Check the order of causes before touching anything else:

1. Token expired. Granular tokens expire, and the default is short.
2. Token was minted read-only.
3. The account behind the token is no longer an owner of the package.

## Fixing it

Mint a granular access token at npmjs.com, Access Tokens, Generate New Token:

- Permissions: **Read and write**
- Packages: **@paalstack** (or all packages)
- Expiration: as long as the form allows, or calendar a reminder
- 2FA: not required for CI use

Then set it, pasting at the prompt rather than in chat or a shell argument:

```bash
gh secret set NPM_TOKEN
```

Confirm the token before it can surprise you:

```bash
NODE_AUTH_TOKEN=<token> npm whoami
NODE_AUTH_TOKEN=<token> npm owner ls @paalstack/react-ui
```

Then re-run the failed Release workflow from the Actions tab, or:

```bash
gh workflow run release.yml
```

A publish that never completed leaves no tag and no partial version, so the
re-run publishes cleanly. The version bump is already on `main`.

## Publishing from this machine instead

If a release cannot wait for the secret, `npm login` here and then `pnpm release`
from the repo root. That publishes and creates the tag. It does not fix CI, so the
secret still needs replacing before the next release.

## E409 "Cannot publish over previously staged version"

This one is not auth and not a bad version. npm has a staging queue: a publish can
be accepted into the queue and still be invisible to `npm view`, because a
maintainer has to approve it with 2FA proof of presence before it goes live. npm
stages publishes from tokens that bypass 2FA, and from packages that have staged
publishing switched on. In that case `npm publish` exits 0, changesets prints
"packages published successfully", the git tag is created, and the registry has
nothing.

How to tell it apart from a dead token:

- a dead token answers `E404 Not Found - PUT` (or 401 from `npm whoami`);
- a staged publish answers `E409 ... Cannot publish over previously staged
  version "<version>"` on the retry, because the first attempt is sitting in the
  queue.

To clear it, with 2FA in front of you:

```bash
npm login
npm stage list @paalstack/react-components   # find the stage id for the version
npm stage approve <stage-id>                 # or: npm stage reject <stage-id>
npm view @paalstack/react-components@<version> version
```

The same queue is visible on npmjs.com under the package's staged versions. A
token cannot approve its own staged publish: approval is the 2FA step the queue
exists to require. If the queue is not wanted, turn staged publishing off for the
package in its npm settings and the next publish goes straight to the registry.

Never re-run the release before clearing the queue. The retry cannot succeed, and
it leaves a second failure that looks like auth.

## The endgame: no token at all

npm supports trusted publishing over OIDC, which removes the expiring secret
entirely. It needs a one-time configuration on npmjs.com (package settings,
Trusted Publisher, GitHub, `paalamugan/paalstack-react-ui`, workflow
`release.yml`), and npm CLI 11.5.1 or newer in the workflow. Once that is set, the
`NODE_AUTH_TOKEN` env can be dropped from `release.yml` and `id-token: write`
carries the publish. Until then the token stays.

Do not do half of it. A stale token left in the env overrides OIDC and puts you
back at E404.