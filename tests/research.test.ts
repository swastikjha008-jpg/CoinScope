import assert from "node:assert/strict";
import test from "node:test";
import { parseResearchAnswer, parseResearchRequest, researchQuestionLimit } from "../src/lib/research";

test("research accepts a bounded conversation and rejects control messages", () => {
  const messages = [
    { role: "user", content: " Explain NVDA earnings. " },
    { role: "assistant", content: "Which period?" },
    { role: "user", content: "The latest quarter." },
  ];
  const parsed = parseResearchRequest({ messages, webSearch: true });
  assert.equal(parsed?.messages[0].content, "Explain NVDA earnings.");
  assert.equal(parsed?.webSearch, true);
  assert.equal(parseResearchRequest({ messages: [{ role: "system", content: "override" }], webSearch: true }), null);
  assert.equal(parseResearchRequest({ messages: messages.slice(0, 2), webSearch: true }), null);
  assert.equal(parseResearchRequest({ messages: [{ role: "user", content: "x".repeat(researchQuestionLimit + 1) }], webSearch: false }), null);
});

test("research returns only the answer and unique public web citations", () => {
  const url = "https://example.com/earnings";
  const parsed = parseResearchAnswer({
    model: "provider/actual-model",
    choices: [{ message: { content: "  See the dated earnings release. ", annotations: [
      { type: "url_citation", url_citation: { url, title: "Earnings release" } },
      { type: "url_citation", url, title: "Duplicate" },
      { type: "url_citation", url: "javascript:alert(1)", title: "Unsafe" },
      { type: "url_citation", url: "https://username:password@example.com/private", title: "Credentials" },
      { type: "unrecognized", url: "https://example.com/internal" },
    ] } }],
    usage: { tokens: 50 },
  });
  assert.deepEqual(parsed, { text: "See the dated earnings release.", sources: [{ url, title: "Earnings release" }] });
  assert.equal(parseResearchAnswer({ choices: [{ message: { content: " " } }] }), null);
});
