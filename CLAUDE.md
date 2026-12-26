# BankTransactionApp

Angular 22 single-page app: a landing page to pick a user, and a dashboard showing that user and role.
Product goals and scope: @docs/goals.md

## Commands

- Dev server: `npm start` (http://localhost:4200)
- Tests, single run: `npm test -- --watch=false`
- Build: `npm run build`
- Format changed files: `npx prettier --write <files>`

## How we work

I'm learning to pair program with an agent, so understanding matters more than speed.

- Work on one task at a time from a file in `docs/features/`, then stop so I can review.
- Before coding, say which files you'll change and why. If there is a real design choice, give me the options and your pick.
- Afterwards, explain any Angular concept that was new in the change, briefly.
- If a request goes beyond `docs/goals.md`, point it out before building it.

## Done means

- New behaviour has a test, and tests and build pass.
- The task is ticked in its feature file.
- I have reviewed the diff. Commit only when I ask.
