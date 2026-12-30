"use client";

import { useEffect, useRef, useState } from "react";
import { ChatDotsFill, X, SendFill } from "react-bootstrap-icons";
import styles from "./ChatWidget.module.css";

type Message = { role: "user" | "assistant"; content: string };

const GREETING: Message = {
  role: "assistant",
  content:
    "Hello! I am the Derma Suite assistant. Ask me about our skin, hair and laser treatments, clinic timings, address, or booking an appointment.",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    const nextMessages = [...messages, userMsg];

    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(1) }),
      });
      const data = await res.json().catch(() => ({}));

      const reply =
        data.reply ||
        data.error ||
        "Sorry, something went wrong. Please call +91 8799505624.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I could not connect. Please check your internet or call +91 8799505624.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <div className={styles.panel} role="dialog" aria-label="Clinic chat assistant">
          <div className={styles.header}>
            <div>
              <p className={styles.headerTitle}>Derma Suite Assistant</p>
              <p className={styles.headerSub}>Ask about treatments &amp; booking</p>
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className={styles.messages}>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`${styles.bubble} ${
                  m.role === "user" ? styles.user : styles.bot
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className={`${styles.bubble} ${styles.bot} ${styles.typing}`}>
                Typing...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              className={styles.input}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Your message"
              disabled={loading}
            />
            <button
              type="submit"
              className={styles.send}
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <SendFill size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={styles.toggle}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat assistant"}
      >
        {open ? <X size={22} /> : <ChatDotsFill size={24} />}
      </button>
    </>
  );
}
