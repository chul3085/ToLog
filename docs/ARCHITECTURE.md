# ToLog — Technical architecture

Public technical overview, December 2026. This is a high-level summary of the project's internal development records, not an infrastructure deployment guide.

## System overview

```mermaid
flowchart TD
  U["Android app / Doing assistant"] --> A["Authentication"]
  U --> S["Personal and shared planning"]
  U --> B["Cloud AI backend"]
  A --> F["Firebase"]
  S --> F
  B --> R["AI provider routing"]
  R --> G["Google Gemini / Vertex AI"]
  R --> O["OpenAI"]
  R -. "Planned evaluation" .-> X["xAI Grok"]
  B --> D["Usage and operational records"]
  R --> P["Task or schedule proposal"]
  P --> U
```

## Components

| Component | Role |
| --- | --- |
| Native Android / Kotlin | Personal tasks, calendars, shared planning and assistant UI |
| Firebase | Authentication and shared data workflows |
| Cloudflare Workers | Cloud AI request processing and backend integration |
| Cloudflare D1 | Backend usage and operational records, verified in the local development environment |
| Gemini / Vertex AI | Text provider described in the December 3 development roadmap |
| OpenAI | Existing AI provider and fallback described in that roadmap |
| xAI Grok | Planned additional provider; not integrated or benchmarked yet |

## Interaction design

The assistant is intended to interpret a natural-language request, generate a structured task or schedule proposal, and let the user review and confirm it before saving. Follow-up corrections, proactive reminders and group coordination are ongoing development areas.

The November 25 cloud verification record documents authentication, backend health checks, automated Worker tests and a successful live OpenAI task-proposal request. The December 3 internal roadmap documents a move toward Vertex AI text routing with OpenAI fallback. This public overview does not independently verify current production deployment or all end-user flows.

## Public disclosure boundary

Private source code, credentials, endpoint configuration, user records and infrastructure identifiers are deliberately excluded. This diagram is conceptual and omits implementation details.
