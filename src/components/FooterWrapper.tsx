"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AdSlot from "./AdSlot";

export default function FooterWrapper() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <>
    <div style={{ maxWidth: "var(--max-w)", margin: "0 auto", padding: "0 1.5rem 2rem" }}>
      <AdSlot slot="0987654321" />
    </div>
    <footer style={{
      borderTop: "1px solid var(--sand)",
      background: "var(--cream)",
      padding: "3rem 1.5rem",
      textAlign: "center",
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.25rem",
      }}>
        <span style={{
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: "1.5rem",
          color: "var(--ink)",
        }}>
          a<span style={{ color: "var(--accent)" }}>.</span>
        </span>
        <div style={{
          display: "flex",
          gap: "1.5rem",
          fontSize: "0.8125rem",
          color: "var(--stone-dark)",
        }}>
          <Link href="/journal" style={{ color: "inherit", textDecoration: "none" }}>Journal</Link>
          <Link href="/about" style={{ color: "inherit", textDecoration: "none" }}>About</Link>
          <Link href="/contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</Link>
          <Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link>
        </div>
        <Link href="/support" style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.5rem 1rem",
          background: "var(--accent)",
          color: "white",
          borderRadius: "100px",
          fontSize: "0.8125rem",
          fontWeight: 500,
          textDecoration: "none",
        }}>
          Support my work
        </Link>
        <p style={{
          fontSize: "0.75rem",
          color: "var(--stone)",
          marginTop: "0.5rem",
        }}>
          © {new Date().getFullYear()} Anjali Shrestha · Made with care in Nepal
        </p>
      </div>
    </footer>
    </>
  );
}
