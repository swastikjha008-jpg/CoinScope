import type { ResearchAnswer, ResearchMessage, ResearchRequest, ResearchSource } from "../types/research";
import { record, string, webUrl } from "./api/normalize";

export const researchQuestionLimit = 1_600;
export const researchAnswerLimit = 10_000;
export const researchContextExchanges = 3;

export function parseResearchRequest(input: unknown): ResearchRequest | null {
  const { messages: inputMessages, webSearch } = record(input);
  if (typeof webSearch !== "boolean" || !Array.isArray(inputMessages) || inputMessages.length % 2 !== 1
    || inputMessages.length > researchContextExchanges * 2 + 1) return null;

  const messages: ResearchMessage[] = [];
  for (const [index, item] of inputMessages.entries()) {
    const row = record(item);
    const role = index % 2 === 0 ? "user" : "assistant";
    const content = string(row.content);
    if (row.role !== role || !content || content.length > (role === "user" ? researchQuestionLimit : researchAnswerLimit)) return null;
    messages.push({ role, content });
  }
  return { messages, webSearch };
}

export function parseResearchAnswer(input: unknown): ResearchAnswer | null {
  const { choices } = record(input);
  const message = Array.isArray(choices) ? record(record(choices[0]).message) : {};
  const text = string(message.content);
  if (!text) return null;

  const sources = new Map<string, ResearchSource>();
  if (Array.isArray(message.annotations)) {
    for (const annotation of message.annotations) {
      const entry = record(annotation);
      if (entry.type !== "url_citation") continue;

      const citation = record(entry.url_citation ?? entry);
      const url = webUrl(citation.url);
      if (!url || url.length > 2_048 || sources.has(url)) continue;

      const { hostname, username, password } = new URL(url);
      if (username || password) continue;
      const title = (string(citation.title) ?? hostname).slice(0, 160);
      sources.set(url, { url, title });
      if (sources.size === 8) break;
    }
  }
  return { text: text.slice(0, researchAnswerLimit), sources: [...sources.values()] };
}
