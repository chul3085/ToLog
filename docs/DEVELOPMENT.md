# ToLog — Development evidence

Public summary of dated internal verification records. Compiled December 7, 2026. These are historical recorded results, not a fresh test run of the latest release.

## November 13, 2026 — Android v26

The development status record reports implementation of task swipe actions, notifications for role and assignment changes, and group/profile UI refinements.

| Check | Recorded result |
| --- | --- |
| Android automated tests | 995 passed, 3 excluded, 0 failed (998 total) |
| Direct distribution permission tests | 4 passed, 0 failed |
| Public test APK | Anonymous download verification recorded |

An earlier test build is available in the project's [test distribution repository](https://github.com/chul3085/withdo-android-test-downloads). Older artifacts may use the former WithDo name. This is a test distribution, not a claim of a current production release.

## November 25, 2026 — Cloud AI verification

| Check | Recorded result |
| --- | --- |
| Cloud development dependency setup | Successful |
| Local authentication readiness and backend health | Successful |
| Unauthenticated AI request | Rejected |
| Worker automated tests | 54 / 54 passed |
| Live OpenAI text proposal | One successful authenticated request with a validated personal-task proposal |
| Android development APK build | Successful |
| Android full unit-test run | 1,144 passed, 117 failed, 8 skipped (1,269 total) |
| Android lint | 1 error, 217 warnings |

The November 25 Android regression and lint checks did not pass in full. This historical result is included for transparency. Physical-device execution and actual saving from the app were not verified in that run.

## December 3, 2026 — AI development roadmap

The internal roadmap describes Vertex AI / Gemini text routing with an OpenAI fallback, and identifies response latency, prompt size and inference cost as optimization priorities. It also records work on calendar editing, templates and suggestion handling. Roadmap goals must not be interpreted as achieved benchmark results.

## Next verification

- Refresh Android and backend automated test results against the latest development revision.
- Validate end-to-end assistant proposal, confirmation and saving on physical devices.
- Test authentication, cross-device collaboration and notification delivery.
- Evaluate additional AI providers on representative Korean-language productivity tasks.

These dated records document ongoing development, not a guarantee of production readiness. No private logs, user identifiers or credentials are included.
