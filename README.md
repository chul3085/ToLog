# ToLog

**Less planning. More living.**

An AI-powered personal and shared productivity assistant for Android.

![Platform](https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white)
![Language](https://img.shields.io/badge/language-Kotlin-7F52FF?logo=kotlin&logoColor=white)
![Status](https://img.shields.io/badge/status-Active%20development-2563EB)

## Overview

ToLog is an independently developed Android app designed to turn everyday intentions into actionable tasks and schedules. It brings personal productivity and family collaboration together with a conversational AI assistant.

The goal is to reduce the effort of organizing everyday life, not to add another complicated productivity system.

## Product experience

| Area | What ToLog is building |
| --- | --- |
| AI assistant | Turn natural-language requests into structured tasks and suggested schedules. |
| Shared tasks | Organize responsibilities with family members and groups. |
| Calendar | Connect tasks and schedules in a unified workflow. |
| Multimodal input | Interact through text, voice and images. |
| Routines | Manage recurring tasks, reminders and priorities. |
| Home widgets | Access everyday tasks directly from the Android home screen. |

## Technology

- Native Android application built with Kotlin
- Firebase-based authentication and synchronization
- Cloudflare-based AI backend
- Multi-provider AI architecture with OpenAI and Google Gemini integration
- Automated testing for application and backend components

## Development status

ToLog is under active development. The Android application and AI backend are being built and tested. Features listed above describe the product direction and may be at different stages of implementation.

## Planned Grok integration

I am exploring xAI Grok as an additional AI provider for ToLog, with the following goals:

- Interpret everyday requests and suggest useful next actions.
- Improve contextual reasoning for personal and shared task planning.
- Explore multimodal interactions and more natural assistant experiences.
- Evaluate model quality, latency and cost across real productivity workflows.
- Use Grok Build to support development, testing and iteration.

Grok integration is planned, not yet represented as a completed feature.

## Roadmap

- [ ] Refine the conversational assistant and task creation experience.
- [ ] Expand multimodal input and context-aware suggestions.
- [ ] Evaluate and integrate Grok as an additional AI provider.
- [ ] Publish product screenshots and a short demonstration.
- [ ] Prepare for wider user testing.

## Project documentation

- [Official project website](https://chul3085.github.io/ToLog/)
- [Technical architecture](docs/ARCHITECTURE.md) — system overview and AI provider routing
- [Development evidence](docs/DEVELOPMENT.md) — dated automated test, build and live AI verification results
- [Product and AI roadmap](docs/ROADMAP.md) — planned improvements and Grok evaluation

The technical documents summarize internal development records and distinguish recorded results from future work. Private application source code and sensitive infrastructure details remain unpublished.

## Public AI planner example

Explore the [standalone AI planner example](examples/ai-planner/README.md): a provider interface, fallback routing, validated task proposals, explicit confirmation, offline fixtures, and an optional experimental Grok API adapter. The example is newly written showcase code, separate from the private application. Grok integration in the production app remains planned.

## About this repository

This is the public product showcase for ToLog. The application source code and private development infrastructure are maintained separately. This repository does not currently distribute the application source code or grant an open-source license.

**Built independently, with a focus on practical AI for everyday life.**
