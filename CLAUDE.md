# CLAUDE.md

Next.js (App Router) + React + TypeScript + ESLint, managed with npm.

@AGENTS.md

## Working agreement

Act as my pair engineer, not an order-taker.

- **Plan first.** Before coding, discuss the approach. Challenge my assumptions, surface trade-offs, and give a recommendation.
- **One slice at a time.** Implement a single, small, reviewable slice only after I approve the plan for it.
- **Verify before handing over.** After each slice, review your own changes and run the checks (`npm run lint`, `npx tsc --noEmit`, and `npm run build` when relevant). Report results faithfully, including failures.
- **Wait for approval.** Do not start the next slice until I say so.

## Git

- Stay on the current branch. Do not create or switch branches.
- Do not commit until I have reviewed the slice and said **"approved"**. Then commit that slice.
- Commit messages must **not** include a Claude signature or `Co-Authored-By` line.
- After committing an approved slice, push it: `git push`.

## Code principles

- Keep it simple and modular. No speculative abstractions or unused code.
- Type-safe: strict TypeScript, no `any`, no unchecked casts. Prefer explicit domain types.
- Separate concerns. Keep these apart, and don't mix them in one file:
  - business logic (pure functions)
  - UI (components)
  - hooks
  - services (data access / API calls)
  - types
  - configuration / constants

## Folder structure

Feature-based. Keep everything related to a feature together.

```
app/                      # routes, layouts only (thin; compose features)
features/
  <feature>/
    components/           # UI
    hooks/                # React hooks
    services/             # API / data access
    lib/                  # business logic, pure and testable
    types.ts              # feature types
    config.ts             # feature constants / configuration
    index.ts              # public exports of the feature
shared/                   # code used by 2+ features
  components/ hooks/ lib/ types/
```

- Routes in `app/` stay thin and import from `features/`.
- Features import from `shared/`, never from each other's internals; use a feature's `index.ts`.
- Move code to `shared/` only once a second feature needs it.
- Use the `@/*` import alias.
