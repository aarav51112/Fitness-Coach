# n8n → App

Turn an existing n8n workflow into a deployed web app. This repo is **one app per workflow** — if you're converting a different workflow, that's a separate repo.

## Pipeline

1. **Audit the workflow's I/O.** Confirm the n8n workflow can receive the payload the frontend will send and return a response the frontend can render — typically a `Webhook` trigger node in, a `Respond to Webhook` node out. Use the n8n MCP to inspect/edit the workflow and the `n8n` skill for node config reference. Fix the workflow before touching the frontend.
2. **Build the frontend.** Next.js + React, developed and tested locally against the real n8n webhook (no mocking the workflow). Use the `frontend-design` skill for UI work.
3. **Push to GitHub** via the GitHub MCP once the app works end-to-end locally.
4. **Deploy on Vercel.** First time: connect the repo to a Vercel project. After that, pushes to GitHub auto-deploy — this step only happens once per repo, not every session.

## Folder structure

- `/app` (or `/src`) — the Next.js app
- `/workflows` — exported n8n workflow JSON, one `.md` per workflow describing its expected request/response shape (the contract the frontend is built against)
- `.env.local` — n8n webhook URL(s) and secrets, gitignored

## Integration convention

Default: the frontend POSTs to the n8n **Production Webhook URL**, and the workflow responds via a **Respond to Webhook** node returning JSON. Treat this as a default, not a given — confirm the actual shape per workflow during the audit step.

## Tools

- **n8n MCP** — inspect and edit workflows, look up node configuration, read the live n8n instance
- **GitHub MCP** — push commits, open PRs
- **`n8n` skill** — workflow/node conventions and templates
- **`frontend-design` skill** — frontend UI/UX work

## Conventions

- Next.js + React only — no other frontend framework
- No auth, scaffolding, or abstractions beyond what the specific workflow needs
- Only commit/push when asked
