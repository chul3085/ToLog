import { createDraft, confirmDraft } from "./planner.mjs";
import { fixtureProvider, grokProvider } from "./providers.mjs";

// Synthetic example only. No personal data, persistence or external actions.
const input = "여행 준비물 목록을 검토하는 할 일을 추가해 줘.";
const live = process.argv.includes("--live");
try {
  const providers = live
    ? [grokProvider({ apiKey: process.env.XAI_API_KEY, model: process.env.XAI_MODEL })]
    : [fixtureProvider()];
  const draft = await createDraft(input, providers);
  console.log(JSON.stringify({ mode: live ? "live" : "offline_fixture", draft }, null, 2));
  console.log("Confirmation preview:", confirmDraft(draft, true));
} catch {
  console.error("Unable to produce a valid proposal. No task was saved.");
  process.exitCode = 1;
}
