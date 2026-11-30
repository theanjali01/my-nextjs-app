import type { Metadata } from "next";
import SupportContactForm from "@/components/SupportContactForm";

export const metadata: Metadata = {
  title: "Support — Anjali Shrestha",
  description: "Support my work and help keep this journal running.",
};

export default function SupportPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      <section style={{ padding: "8rem 1.5rem 5rem" }}>
        <div style={{ maxWidth: "520px", margin: "0 auto", width: "100%" }}>

          {/* Header */}
          <div style={{ marginBottom: "3rem" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.5rem",
            }}>
              <div style={{
                width: "40px",
                height: "3px",
                background: "var(--accent)",
                borderRadius: "2px",
              }} />
              <span style={{
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--stone-dark)",
                fontWeight: 500,
              }}>
                Support
              </span>
            </div>
            <h1 style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "clamp(2rem, 5vw, 2.75rem)",
              fontWeight: 400,
              color: "var(--ink)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: "1.25rem",
            }}>
              Keep this journal<br />
              <span style={{ color: "var(--accent)" }}>alive</span>
            </h1>
            <p style={{
              fontSize: "1.0625rem",
              color: "var(--ink-light)",
              lineHeight: 1.8,
            }}>
              Writing takes time. Wandering takes courage. If my words have meant something to you, consider supporting my work.
            </p>
          </div>

          {/* Tip Link */}
          <a
            href="https://kamauchanepali.com/tip/anjjj_kkk"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "1.5rem",
              background: "white",
              border: "1px solid var(--sand)",
              borderRadius: "0.75rem",
              textDecoration: "none",
              marginBottom: "2rem",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{
                width: "48px",
                height: "48px",
                background: "linear-gradient(135deg, var(--accent) 0%, var(--sage) 100%)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.25rem",
              }}>
                ☕
              </div>
              <div>
                <div style={{
                  fontWeight: 500,
                  color: "var(--ink)",
                  marginBottom: "0.25rem",
                  fontSize: "1rem",
                }}>
                  Send a tip
                </div>
                <div style={{ fontSize: "0.875rem", color: "var(--stone-dark)" }}>
                  via Kamaucha Nepal
                </div>
              </div>
            </div>
            <span style={{
              color: "var(--accent)",
              fontSize: "1.25rem",
              fontWeight: 300,
            }}>→</span>
          </a>

          {/* Contact Form */}
          <SupportContactForm />

          {/* Thank you */}
          <p style={{
            marginTop: "3rem",
            fontSize: "0.9375rem",
            color: "var(--stone-dark)",
            lineHeight: 1.8,
            textAlign: "center",
          }}>
            Every contribution means the world to me.<br />
            Thank you for being here.
          </p>

        </div>
      </section>
    </div>
  );
}
