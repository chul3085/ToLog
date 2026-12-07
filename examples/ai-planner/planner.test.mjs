import test from "node:test";
import assert from "node:assert/strict";
import { validateProposal, createDraft, confirmDraft } from "./planner.mjs";
import { fixtureProvider, grokProvider } from "./providers.mjs";

const valid = { title: "Review checklist", dueAt: null, priority: "normal" };

test("valid JSON becomes a task draft", () => {
  assert.deepEqual(validateProposal(JSON.stringify(valid)), valid);
});
test("valid UTC date is accepted", () => {
  const dueAt = "2027-01-23T06:00:00Z";
  assert.equal(validateProposal({ ...valid, dueAt }).dueAt, dueAt);
});
test("invalid dates and unexpected fields are rejected", () => {
  assert.throws(() => validateProposal({ ...valid, dueAt: "2027-02-30T06:00:00Z" }));
  assert.throws(() => validateProposal({ ...valid, execute: true }));
});
test("invalid JSON, priority and title are rejected", () => {
  assert.throws(() => validateProposal("not json"));
  assert.throws(() => validateProposal({ ...valid, priority: "urgent" }));
  assert.throws(() => validateProposal({ ...valid, title: " " }));
});
test("offline provider produces an unconfirmed draft", async () => {
  const draft = await createDraft("Review a checklist", [fixtureProvider()]);
  assert.equal(draft.status, "needs_confirmation");
  assert.equal(draft.provider, "fixture");
});
test("router falls back when a provider fails or returns invalid data", async () => {
  const broken = { id: "broken", async propose() { throw Error("unavailable"); } };
  const malformed = { id: "malformed", async propose() { return "oops"; } };
  const draft = await createDraft("Review a checklist", [broken, malformed, fixtureProvider()]);
  assert.deepEqual(draft.attempts.map(x => x.outcome), ["failed", "failed", "valid"]);
});
test("all failed providers reject instead of inventing a task", async () => {
  await assert.rejects(createDraft("Review", [{ id: "bad", async propose() { return {}; } }]));
});
test("empty input is rejected before contacting a provider", async () => {
  let called = false;
  await assert.rejects(createDraft(" ", [{ id: "p", async propose() { called = true; } }]));
  assert.equal(called, false);
});
test("confirmation is explicit and does not persist anything", async () => {
  const draft = await createDraft("Review", [fixtureProvider()]);
  assert.deepEqual(confirmDraft(draft, false), { status: "cancelled" });
  assert.equal(confirmDraft(draft, true).status, "confirmed_preview");
});
test("Grok adapter uses a mocked HTTP transport; no API charge", async () => {
  const provider = grokProvider({
    apiKey: "test-only", model: "example-model",
    async fetchImpl(url, options) {
      assert.equal(url, "https://api.x.ai/v1/responses");
      const body = JSON.parse(options.body);
      assert.equal(body.model, "example-model");
      assert.equal(body.store, false);
      return { ok: true, async json() {
        return { status: "completed", output: [{
          type: "message", role: "assistant", content: [
            { type: "output_text", text: JSON.stringify(valid) }
          ]
        }] };
      } };
    }
  });
  const draft = await createDraft("Review", [provider]);
  assert.deepEqual(draft.proposal, valid);
});
test("Grok HTTP failure is surfaced without raw error body", async () => {
  const provider = grokProvider({
    apiKey: "test-only", model: "example-model",
    async fetchImpl() { return { ok: false, status: 429 }; }
  });
  await assert.rejects(createDraft("Review", [provider]));
});
