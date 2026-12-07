# AI task planner — public integration example

A small, standalone JavaScript demonstration inspired by ToLog's multi-provider AI architecture and proposed task-confirmation workflow. This is newly written showcase code, not extracted production source and not evidence of a completed Grok integration.

## What it demonstrates

- A shared provider interface and caller-controlled fallback order.
- Structured task proposal validation, including dates and permitted fields.
- Explicit confirmation before a hypothetical save; no actual persistence.
- Offline deterministic fixtures and a separate, opt-in Grok Responses API adapter.
- Unit tests using mocked HTTP, with no credentials or network required.

## Run locally

Requires Node.js 20 or newer. From the repository root:

```sh
node examples/ai-planner/demo.mjs
node --test examples/ai-planner/planner.test.mjs
```

The offline fixture always returns the same synthetic task; it is not an AI inference. Tests are provided for local execution. No test execution result is claimed by this initial publication.

## Optional live Grok experiment

Configure `XAI_API_KEY` and `XAI_MODEL` in your local shell or secret manager. Choose a model available to your API account. Do not commit keys, paste them into the website, or add them to client-side code.

```sh
node examples/ai-planner/demo.mjs --live
```

This explicitly sends one synthetic request to the xAI API and may incur charges. Live access, output compatibility, latency and costs have not been verified in this example. See [official developer documentation](https://docs.x.ai/). No live request occurs by default.

## Scope

No production source, real user records, deployment credentials or internal endpoints are included. This demonstration does not save tasks, access calendars, or perform external actions. ToLog itself remains a private application under development.
