# Fitness Coach — Workflow Contract

Source workflow: `Fitness Coach` (n8n id `pbgVZ2BrdAJxe28u`), active. Export: [fitness-coach.json](./fitness-coach.json).

## Endpoint

```
POST {N8N_BASE_URL}/webhook/fitness-coach
```

Header-auth protected via the `Fitness Coach Webhook Secret` credential (n8n credential id `G111j1HVtj87wHsY`, type `httpHeaderAuth`). Header name: `X-Webhook-Secret`. The secret value itself is not readable via the n8n API/MCP for security reasons — **get it from the n8n UI** (Credentials → "Fitness Coach Webhook Secret" → Value field) and put it in `.env.local` (see below). Every request must include this header or the webhook rejects it.

## Request

```json
{
  "message": "<string, the user's chat message>",
  "sessionId": "<string, stable per browser/visitor — same id across calls preserves conversational memory>"
}
```

## Response

Single-shot JSON (not streamed):

```json
{
  "reply": "<string, the coach's response>",
  "sessionId": "<string, echoed back from the request>"
}
```

## Behavior notes

- **Memory**: `Simple Memory` (buffer window) is keyed by `sessionId`. Reusing the same `sessionId` across requests gives the agent recall of prior turns in that conversation. A new/different `sessionId` starts a fresh conversation with no memory of past sessions.
- **Model**: `anthropic/claude-sonnet-5` via OpenRouter, max 1500 output tokens.
- **Persona**: "Coach" — direct, evidence-based fitness/nutrition/recovery guidance. Hard safety rules baked into the system prompt: never diagnoses injuries (redirects to a professional), never gives disordered-eating/weight-cutting numeric targets, no advanced supplement dosing, asks for training essentials (training age, current numbers, equipment, time) before prescribing a plan.
- **Failure modes to handle client-side**: missing/invalid `message`, webhook auth failure (wrong/missing header), and n8n/model errors — none of these are guaranteed to return a friendly shape, so the frontend's proxy route should normalize failures into a clean `{error: string}` response and never leak the header secret or raw n8n error bodies to the browser.

## Required env vars for the frontend

```
N8N_WEBHOOK_URL=<base>/webhook/fitness-coach
N8N_WEBHOOK_SECRET_HEADER_NAME=<from n8n UI credential>
N8N_WEBHOOK_SECRET=<from n8n UI credential>
```
