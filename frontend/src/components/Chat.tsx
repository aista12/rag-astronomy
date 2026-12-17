import { useEffect, useRef, useState } from "react";
import { sendMessage } from "../services/chat.service";
import type { Message } from "../types/chat";
import "./Chat.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function handleSend(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await sendMessage(question);

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.answer,
        sources: response.sources,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error instanceof Error
            ? `Sorry, something went wrong: ${error.message}`
            : "Sorry, something went wrong. Please try again.",
      };

      setMessages((previous) => [...previous, errorMessage]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="chat-page">
      <section className="chat-container">
        {/* Header */}
        <header className="chat-header">
          <div className="brand">
            <div className="brand-icon">◉</div>

            <div>
              <h1>Astronomy Assistant</h1>
              <p>Your guide to the universe</p>
            </div>
          </div>

          <div className="online-status">
            <span className="status-dot" />
            Online
          </div>
        </header>

        {/* Messages */}
        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="welcome-screen">
              <h2>Explore the universe.</h2>
              <p>Ask a question. Discover something new.</p>

              <div className="suggestions">
                <button
                  type="button"
                  onClick={() => setInput("What is a black hole?")}
                >
                  What is a black hole?
                </button>

                <button
                  type="button"
                  onClick={() => setInput("How are stars formed?")}
                >
                  How are stars formed?
                </button>

                <button
                  type="button"
                  onClick={() => setInput("What is the Milky Way?")}
                >
                  What is the Milky Way?
                </button>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <article
              key={message.id}
              className={`message ${message.role}`}
            >
              {message.role === "assistant" && (
                <div className="assistant-avatar">✦</div>
              )}

              <div className="message-content">
                {message.role === "assistant" && (
                  <span className="message-author">
                    Astronomy Assistant
                  </span>
                )}

                <div className="message-text">
                  {message.role === "assistant" ? (
                    <div className="markdown-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    message.content
                  )}
                </div>

                {message.sources && message.sources.length > 0 && (
                  <details className="sources">
                    <summary>
                      📚 Sources ({message.sources.length})
                    </summary>

                    <div className="source-list">
                      {message.sources.map((source) => (
                        <span
                          className="source-tag"
                          key={source.chunkIndex}
                        >
                          Chunk {source.chunkIndex + 1}
                          {" · "}
                          {source.similarity.toFixed(3)}
                        </span>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            </article>
          ))}

          {loading && (
            <div className="message assistant">
              <div className="assistant-avatar">✦</div>

              <div className="message-content loading-message">
                <span className="message-author">
                  Astronomy Assistant
                </span>

                <div className="typing-indicator">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form className="chat-input-area" onSubmit={handleSend}>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask anything about astronomy..."
            disabled={loading}
            aria-label="Ask an astronomy question"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Send message"
          >
            ↑
          </button>
        </form>

        <p className="footer-note">
          Answers are generated using your astronomy book.
        </p>
      </section>
    </main>
  );
}

export default Chat;
