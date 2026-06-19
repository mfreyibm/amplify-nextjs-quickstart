# Amplify Next.js Quickstart

Next.js 16 + AWS Amplify Gen 2 starter with auth, route-group guard,
theme toggle, and 8bit/shadcn UI ready to go.

## What's included

- **Cognito email auth** with `NEW_PASSWORD_REQUIRED` challenge handled
  inline in the login form (admin-created users with temp passwords work)
- **Route group `(authed)`** with a client-side auth guard — drop a page
  under it and it's protected
- **Module-level Amplify configuration** (the gotcha: avoids a race where
  guards run before Auth is configured and bounce signed-in users)
- **Tailwind v4 + shadcn (Radix Nova) + 8bitcn** retro components
- **Light/dark theme toggle** — icon in nav + `D` keyboard shortcut
- **Sample `Todo` data model** with owner-based authorization
- **Pages**: 8bit `/demo` showcase, `/secret` session inspector, custom 404

## Prerequisites

- Node.js 20.x
- AWS account + AWS CLI configured (`aws configure`)
- Either a globally-installed Amplify Gen 2 CLI or use `npx ampx`

## Quickstart

### 1. Install

```bash
npm install
```

### 2. Spin up your sandbox backend

```bash
npx ampx sandbox
```

This deploys Cognito + AppSync + S3 to your AWS account and writes a
fresh `amplify_outputs.json` pointing at them. Leave it running.

### 3. Run the dev server (in another terminal)

```bash
npm run dev
```

Visit http://localhost:3000.

### 4. Create a test user

Grab the `user_pool_id` from `amplify_outputs.json` (under `auth`), then:

```bash
POOL_ID=<your-pool-id>

aws cognito-idp admin-create-user \
  --user-pool-id "$POOL_ID" \
  --username you@example.com \
  --user-attributes Name=email,Value=you@example.com Name=email_verified,Value=true \
  --message-action SUPPRESS

aws cognito-idp admin-set-user-password \
  --user-pool-id "$POOL_ID" \
  --username you@example.com \
  --password 'YourPass!1' \
  --permanent
```

Omit `--permanent` to test the `NEW_PASSWORD_REQUIRED` flow on first
sign-in.

### 5. Sign in

http://localhost:3000/login → enter the credentials. Land on home with
a session card.

## Project structure

```
amplify/
├── auth/resource.ts      # Cognito email auth
├── data/resource.ts      # Todo model — replace with your own
├── storage/resource.ts   # S3 with per-user prefix examples
└── backend.ts            # defineBackend({ auth, data, storage })

src/
├── app/
│   ├── (authed)/         # Route group: client-side auth guard
│   │   ├── layout.tsx    #   getCurrentUser() check, redirects to /login
│   │   ├── demo/         #   8bit component showcase
│   │   └── secret/       #   Session inspector
│   ├── login/page.tsx    # signIn + NEW_PASSWORD_REQUIRED challenge
│   ├── not-found.tsx     # 8bit 404
│   ├── page.tsx          # Public home with auth-aware shell
│   ├── layout.tsx        # ThemeProvider + AmplifyProvider + Nav
│   └── globals.css       # Tailwind v4 tokens (light + dark themes)
├── components/
│   ├── nav.tsx           # Brand + auth-aware links + sign-in/out
│   ├── theme-toggle.tsx  # Sun/moon icon + 'D' keyboard shortcut
│   ├── providers/
│   ├── ui/               # shadcn primitives (Radix Nova)
│   └── ui/8bit/          # 8bitcn retro wrappers
└── lib/
    ├── amplify-config.ts # Module-level Amplify.configure
    ├── data-client.ts    # generateClient<Schema>()
    └── utils.ts          # cn helper
```

## Implementation notes

### Module-level Amplify config

`src/lib/amplify-config.ts` calls `Amplify.configure()` at module-import
time, **not** inside a `useEffect`. This avoids a race where
`(authed)/layout.tsx`'s `getCurrentUser()` fires before the provider's
effect runs and bounces signed-in users through `/login`. **Don't move
this back into a `useEffect`.**

### NEW_PASSWORD_REQUIRED handling

When users are created via `admin-create-user` with a temporary password,
Cognito requires a password change on first sign-in. The login form
handles this with a second-stage form — see `src/app/login/page.tsx`.
Skip with `admin-set-user-password --permanent`.

### Adding a protected route

Drop a `page.tsx` under `src/app/(authed)/<your-route>/`. The shared
`layout.tsx` runs `getCurrentUser()` on mount and redirects to `/login`
if it throws. No additional setup.

### shadcn variant

Uses Radix Nova (the classic shadcn variant). Stay on this for
compatibility with third-party registries (8bitcn, etc.) — almost all
assume it.

## Next steps

- Replace the `Todo` model with your own in `amplify/data/resource.ts`
- Add Lambda functions: drop them in `amplify/functions/<name>/{resource.ts, handler.ts}` and register in `backend.ts`
- For multi-environment deploy, push branches to Amplify Hosting

## License

MIT
