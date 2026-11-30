"use client";

import { useState } from "react";

export default function SupportContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.875rem 1rem",
    background: "var(--cream)",
    border: "1px solid var(--sand)",
    borderRadius: "0.5rem",
    fontSize: "0.9375rem",
    color: "var(--ink)",
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  if (status === "sent") {
    return (
      <div style={{
        padding: "2.5rem",
        background: "white",
        border: "1px solid var(--sand)",
        borderRadius: "0.75rem",
        textAlign: "center",
      }}>
        <div style={{
          width: "48px",
          height: "48px",
          background: "var(--sage)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 1rem",
          fontSize: "1.25rem",
        }}>
          ✓
        </div>
        <p style={{
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: "1.25rem",
          color: "var(--ink)",
          marginBottom: "0.5rem",
        }}>
          Message sent!
        </p>
        <p style={{ fontSize: "0.9375rem", color: "var(--ink-light)" }}>
          Thank you for reaching out. I&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <div style={{
      padding: "1.75rem",
      background: "white",
      border: "1px solid var(--sand)",
      borderRadius: "0.75rem",
    }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <p style={{
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: "1.125rem",
          color: "var(--ink)",
          marginBottom: "0.25rem",
        }}>
          Or, say hello
        </p>
        <p style={{ fontSize: "0.875rem", color: "var(--stone-dark)" }}>
          Questions, collaborations, or just want to connect
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
          <input
            type="text"
            required
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            style={inputStyle}
            placeholder="Your name"
          />
          <input
            type="email"
            required
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            style={inputStyle}
            placeholder="your@email.com"
          />
        </div>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          style={{ ...inputStyle, resize: "vertical" }}
          placeholder="What's on your mind?"
        />

        {status === "error" && (
          <p style={{ fontSize: "0.875rem", color: "var(--accent-dark)" }}>
            Something went wrong. Please try again.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          style={{
            padding: "0.875rem 1.75rem",
            background: "var(--ink)",
            color: "var(--cream)",
            border: "none",
            borderRadius: "100px",
            fontSize: "0.9375rem",
            fontWeight: 500,
            fontFamily: "inherit",
            cursor: status === "sending" ? "wait" : "pointer",
            alignSelf: "flex-start",
            opacity: status === "sending" ? 0.7 : 1,
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
      </form>
    </div>
  );
}
