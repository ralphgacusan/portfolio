import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUp, FiArrowUpRight, FiMessageSquare, FiMinus, FiRefreshCw } from "react-icons/fi";
import { getReply, suggestedQuestions, welcome } from "./replies";
import "./PortfolioChat.css";

function BotMark() {
  return <span className="portfolio-chat__bot" aria-hidden="true"><i /><i /></span>;
}

function AnswerLink({ link }) {
  const external = /^https?:/.test(link.href) || link.href.endsWith(".pdf");
  const content = <>{link.label}<FiArrowUpRight aria-hidden="true" /></>;
  return link.href.startsWith("/") && !external
    ? <Link to={link.href}>{content}</Link>
    : <a href={link.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{content}</a>;
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const nextId = useRef(0);
  const topic = useRef(null);
  const launcher = useRef(null);
  const field = useRef(null);
  const conversation = useRef(null);
  const lastReply = messages.at(-1)?.answer || welcome;

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open && conversation.current) conversation.current.scrollTop = conversation.current.scrollHeight;
  }, [messages, open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  function send(question) {
    const text = question.trim();
    if (!text || text.length > 300) return;
    const reply = getReply(text, topic.current);
    if (reply.context !== undefined) topic.current = reply.context;
    const message = { id: nextId.current++, question: text, answer: reply };
    setMessages((current) => [...current.slice(-19), message]);
    setInput("");
    field.current?.focus();
  }

  return (
    <aside className="portfolio-chat" aria-label="Portfolio assistant">
      {open && <section
        className="portfolio-chat__panel"
        id="portfolio-chat-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="portfolio-chat-title"
        onKeyDown={(event) => { if (event.key === "Escape") { event.stopPropagation(); close(); } }}
      >
        <header className="portfolio-chat__header">
          <BotMark />
          <div className="portfolio-chat__identity">
            <h2 id="portfolio-chat-title">Ralph’s desk<span aria-hidden="true">.</span></h2>
            <p><span className="portfolio-chat__status" />Your pocket portfolio guide</p>
          </div>
          <button type="button" className="portfolio-chat__icon" aria-label="Start a new chat" title="Start a new chat" onClick={() => { setMessages([]); setInput(""); topic.current = null; field.current?.focus(); }}><FiRefreshCw aria-hidden="true" /></button>
          <button type="button" className="portfolio-chat__icon" aria-label="Minimize portfolio assistant" title="Minimize" onClick={close}><FiMinus aria-hidden="true" /></button>
        </header>
        <div className="portfolio-chat__notice">A little guide, not a live person. Preset answers from this portfolio.</div>
        <div className="portfolio-chat__conversation" ref={conversation} role="log" aria-label="Chat conversation" aria-live="polite" aria-relevant="additions">
          <div className="portfolio-chat__greeting"><span>GOOD TO SEE YOU HERE</span><h3>Curious? Ask away<span aria-hidden="true"> ↗</span></h3></div>
          <div className="portfolio-chat__bubble portfolio-chat__bubble--bot"><span className="portfolio-chat__sr-only">Assistant: </span>{welcome.text}</div>
          {messages.map((message) => <div className="portfolio-chat__exchange" key={message.id}>
            <div className="portfolio-chat__bubble portfolio-chat__bubble--user"><span className="portfolio-chat__sr-only">You: </span>{message.question}</div>
            <div className="portfolio-chat__bubble portfolio-chat__bubble--bot">
              <span className="portfolio-chat__sr-only">Assistant: </span>
              <p>{message.answer.text}</p>
              {message.answer.links?.length > 0 && <div className="portfolio-chat__links">{message.answer.links.map((link) => <AnswerLink key={link.href} link={link} />)}</div>}
            </div>
          </div>)}
        </div>
        <div className="portfolio-chat__suggestions" aria-label="Suggested questions">
          {(lastReply.suggestions || welcome.suggestions).map((question) => <button type="button" key={question} onClick={() => send(question)}>{question}<span aria-hidden="true"> ↗</span></button>)}
        </div>
        <form className="portfolio-chat__composer" onSubmit={(event) => { event.preventDefault(); send(input); }}>
          <label className="portfolio-chat__sr-only" htmlFor="portfolio-chat-input">Ask about Ralph’s portfolio</label>
          <input id="portfolio-chat-input" ref={field} value={input} onChange={(event) => setInput(event.target.value)} maxLength={300} placeholder="Ask about Ralph…" autoComplete="off" aria-describedby="portfolio-chat-help" />
          <button type="submit" aria-label="Send question" disabled={!input.trim()}><FiArrowUp aria-hidden="true" /></button>
        </form>
        <footer id="portfolio-chat-help" className="portfolio-chat__footer">Portfolio topics only · Chat stays in this tab</footer>
        <details className="portfolio-chat__topics"><summary>Explore all topics</summary><div>{suggestedQuestions.map((question) => <button key={question} type="button" onClick={() => send(question)}>{question}</button>)}</div></details>
      </section>}
      <button
        type="button"
        ref={launcher}
        className={`portfolio-chat__launcher ${open ? "portfolio-chat__launcher--open" : ""}`}
        onClick={() => open ? close() : setOpen(true)}
        aria-expanded={open}
        aria-controls={open ? "portfolio-chat-panel" : undefined}
        aria-label={open ? "Close portfolio assistant" : "Ask about Ralph: open portfolio assistant"}
      >
        <FiMessageSquare aria-hidden="true" />
        <span>{open ? "Close chat" : "Ask about Ralph"}</span>
        <span className="portfolio-chat__launcher-dot" aria-hidden="true" />
      </button>
    </aside>
  );
}
