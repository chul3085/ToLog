import { SYSTEM_PROMPT } from "./planner.mjs";

// Deterministic fixture for offline demonstrations and tests.
// It is not a language model and is not intended to parse arbitrary input.
export function fixtureProvider() {
  return {
    id: "fixture",
    async propose() {
      return { title: "Review travel checklist", dueAt: null, priority: "normal" };
    }
  };
}

// Experimental adapter for the public xAI Responses endpoint.
// This sample is deliberately separate from the production app.
// Run only with an explicitly configured model and API key.
export function grokProvider({ apiKey, model, fetchImpl = globalThis.fetch } = {}) {
  if (!apiKey || !model) throw new Error("XAI_API_KEY and XAI_MODEL are required");
  if (typeof fetchImpl !== "function") throw new Error("Fetch is unavailable");
  return {
    id: "grok",
    async propose(request) {
      const response = await fetchImpl("https://api.x.ai/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model,
          input: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: request }
          ],
          store: false
        }),
        signal: AbortSignal.timeout(30000)
      });
      if (!response.ok) {
        throw new Error("Provider HTTP status " + response.status);
      }
      const data = await response.json();
      if (data.status !== "completed") throw new Error("Incomplete provider response");
      const text = (data.output ?? [])
        .filter(item => item.type === "message" && item.role === "assistant")
        .flatMap(item => item.content ?? [])
        .filter(part => part.type === "output_text" && typeof part.text === "string")
        .map(part => part.text).join("");
      if (!text) throw new Error("Missing provider output");
      return text;
    }
  };
}
