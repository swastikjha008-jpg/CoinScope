"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, Building2, ChartNoAxesCombined, CircleAlert, Globe2, Layers3, Plus, Sparkles, Square } from "lucide-react";
import Markdown from "react-markdown";
import { LoaderGlitchText } from "@/components/ui/loader-glitch-text";
import { researchContextExchanges, researchQuestionLimit } from "@/lib/research";
import type { ResearchAnswer, ResearchMessage } from "@/types/research";

const suggestions = [
  {
    label: "Understand a business",
    prompt: "How does NVIDIA (NVDA) make money, and what are the main risks in its latest filing?",
    icon: Building2,
  },
  {
    label: "Read an earnings report",
    prompt: "Summarize Microsoft’s latest earnings. What changed in revenue, operating margins, and guidance?",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Research a crypto asset",
    prompt: "What drives demand for Ethereum (ETH), and what metrics help track network usage?",
    icon: Layers3,
  },
];

interface Exchange {
  question: string;
  answer: ResearchAnswer;
  webSearch: boolean;
}

function Answer({ answer, webSearch }: { answer: ResearchAnswer; webSearch: boolean }) {
  const citedUrls = new Set(answer.sources.map(({ url }) => url));

  return (
    <div className="research-answer">
      <div className="research-answer-label"><Sparkles size={15} aria-hidden="true"/> AI Research</div>
      <div className="research-prose">
        <Markdown skipHtml disallowedElements={["img"]} components={{
          a: ({ href, children }) => href && citedUrls.has(href)
            ? <a href={href} target="_blank" rel="noreferrer">{children}</a>
            : <span>{children}</span>,
        }}>{answer.text}</Markdown>
      </div>
      {answer.sources.length ? (
        <div className="research-sources">
          <strong>Sources</strong>
          <ul>{answer.sources.map(({ url, title }) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer">
                <span><b>{title}</b><small>{new URL(url).hostname}</small></span><ArrowUpRight size={14} aria-hidden="true"/>
              </a>
            </li>
          ))}</ul>
        </div>
      ) : webSearch ? <p className="research-no-sources">This answer came back without source links.</p> : null}
    </div>
  );
}

export function ResearchChat({ configured }: { configured: boolean }) {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [webSearch, setWebSearch] = useState(true);
  const activeRequest = useRef<AbortController | null>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => () => activeRequest.current?.abort(), []);

  function clearChat() {
    activeRequest.current?.abort();
    activeRequest.current = null;
    setExchanges([]);
    setPending(null);
    setError("");
    setDraft("");
    input.current?.focus();
  }

  function stopResearch() {
    activeRequest.current?.abort();
    activeRequest.current = null;
    setDraft(pending ?? "");
    setPending(null);
    input.current?.focus();
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = draft.trim();
    if (!question || !configured || activeRequest.current) return;

    const controller = new AbortController();
    activeRequest.current = controller;
    const messages: ResearchMessage[] = exchanges.slice(-researchContextExchanges).flatMap(({ question, answer }) => [
      { role: "user", content: question }, { role: "assistant", content: answer.text },
    ]);
    messages.push({ role: "user", content: question });

    setDraft("");
    setPending(question);
    setError("");

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages, webSearch }),
        signal: controller.signal,
      });
      const data: ResearchAnswer | { error: string } | null = await response.json().catch(() => null);
      if (!data || !response.ok || !("text" in data)) {
        throw new Error(data && "error" in data ? data.error : "Research is temporarily unavailable. Try again shortly.");
      }
      if (activeRequest.current === controller) {
        setExchanges((previous) => [...previous, { question, answer: data, webSearch }]);
      }
    } catch (issue) {
      if (!controller.signal.aborted) {
        setError(issue instanceof Error ? issue.message : "The request failed. Try again.");
        setDraft(question);
      }
    } finally {
      if (activeRequest.current === controller) {
        activeRequest.current = null;
        setPending(null);
      }
    }
  }

  return (
    <>
      <header className="workspace-heading research-heading">
        <div><h1>AI Research</h1><p>Ask about stocks, earnings, or crypto assets.</p></div>
      </header>
      <div className="research-grid">
        <section className="panel research-panel" aria-label="Research chat">
          <div className="research-panel-top">
            <span className="research-panel-title"><Sparkles size={17} aria-hidden="true"/> Research chat</span>
            {exchanges.length || pending ? <button type="button" className="button secondary compact" onClick={clearChat}><Plus size={15} aria-hidden="true"/> New chat</button> : null}
          </div>
          {!exchanges.length && !pending ? (
            <div className="research-empty">
              <div className="research-mark"><ChartNoAxesCombined size={27} strokeWidth={1.65} aria-hidden="true"/></div>
              <h2>What are you researching?</h2>
              <p>Start with a ticker or company name. Ask how the business makes money, what changed last quarter, or which risks matter.</p>
            </div>
          ) : (
            <div className="research-transcript">
              {exchanges.map(({ question, answer, webSearch }, index) => (
                <div className="research-turn" key={index}>
                  <p className="research-question"><span className="sr-only">You asked: </span>{question}</p>
                  <Answer answer={answer} webSearch={webSearch}/>
                </div>
              ))}
              {pending ? <div className="research-turn">
                <p className="research-question"><span className="sr-only">You asked: </span>{pending}</p>
                <div className="research-waiting"><LoaderGlitchText text={webSearch ? "Researching your question" : "Preparing an answer"} intensity="subtle"/></div>
              </div> : null}
            </div>
          )}
          <form className="research-form" onSubmit={send}>
            {error ? <div className="research-error" role="alert"><CircleAlert size={17} aria-hidden="true"/>{error}</div> : null}
            <div className="research-composer">
              <label htmlFor="research-question" className="sr-only">Research question</label>
              <textarea ref={input} id="research-question" name="question" rows={2} maxLength={researchQuestionLimit}
                placeholder="Ask about a stock or cryptocurrency…" value={draft} readOnly={Boolean(pending)}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }}/>
              <div className="research-composer-actions">
                <button type="button" className="research-web-toggle" role="switch" aria-label="Web search"
                  aria-checked={webSearch} disabled={Boolean(pending)} onClick={() => setWebSearch((value) => !value)}>
                  <Globe2 size={15} aria-hidden="true"/> Web search <span className="research-switch-track" aria-hidden="true"/>
                </button>
                {pending ? <button type="button" className="button secondary compact" onClick={stopResearch}><Square size={13} aria-hidden="true"/> Stop</button>
                  : <button type="submit" className="button primary compact" disabled={!configured || !draft.trim()}>Ask AI <ArrowUp size={16} aria-hidden="true"/></button>}
              </div>
            </div>
            <p className="research-note">For informational use. Verify time-sensitive figures with primary sources.</p>
          </form>
        </section>
        <aside className="research-aside">
          {!configured ? <section className="panel research-setup" aria-labelledby="research-setup-title">
            <h2 id="research-setup-title">Connect OpenRouter</h2>
            <p>Set <code>OPENROUTER_API_KEY</code> in <code>.env.local</code> and restart CoinScope to send questions.</p>
            <a href="https://openrouter.ai/settings/keys" target="_blank" rel="noreferrer">OpenRouter API keys <ArrowUpRight size={14} aria-hidden="true"/></a>
          </section> : null}
          <section className="panel research-suggestions" aria-labelledby="research-prompts-title">
            <h2 id="research-prompts-title">Try a question</h2>
            {suggestions.map(({ label, prompt, icon: Icon }) => (
              <button key={label} type="button" disabled={Boolean(pending)} onClick={() => {
                setDraft(prompt);
                setError("");
                input.current?.focus();
              }}>
                <Icon size={17} aria-hidden="true"/>
                <span><strong>{label}</strong><small>{prompt}</small></span>
              </button>
            ))}
          </section>
        </aside>
      </div>
    </>
  );
}
