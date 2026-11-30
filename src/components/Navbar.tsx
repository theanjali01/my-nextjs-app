"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/journal", label: "Journal" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating pill nav — desktop */}
      <nav style={{
        position: "fixed",
        top: "1.25rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: "0.25rem",
        background: scrolled ? "rgba(250,249,247,0.95)" : "rgba(250,249,247,0.7)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(232,228,221,0.8)",
        borderRadius: "100px",
        padding: "0.375rem 0.5rem",
        boxShadow: scrolled ? "0 4px 24px rgba(26,24,22,0.06)" : "none",
        transition: "background 0.3s, box-shadow 0.3s",
      }} className="pill-nav">

        {/* Logo — editorial style */}
        <Link href="/" aria-label="Home" style={{
          marginRight: "0.5rem",
          display: "flex",
          alignItems: "center",
        }}>
          <span style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "1.25rem",
            fontWeight: 400,
            color: "var(--ink)",
            letterSpacing: "-0.02em",
          }}>
            a<span style={{ color: "var(--accent)" }}>.</span>
          </span>
        </Link>

        {links.slice(1).map((l) => {
          const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
          return (
            <Link key={l.href} href={l.href} style={{
              fontSize: "0.8125rem",
              letterSpacing: "0.02em",
              color: active ? "var(--accent)" : "var(--ink-light)",
              textDecoration: "none",
              padding: "0.375rem 0.875rem",
              borderRadius: "100px",
              background: active ? "rgba(45,122,122,0.1)" : "transparent",
              transition: "background 0.15s, color 0.15s",
              whiteSpace: "nowrap",
              fontWeight: active ? 500 : 400,
            }}>
              {l.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile hamburger — shown only on small screens */}
      <div className="mobile-nav-trigger" style={{
        position: "fixed",
        top: "1rem",
        right: "1rem",
        zIndex: 51,
        display: "none",
      }}>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          style={{
            width: "44px", height: "44px",
            background: "rgba(250,249,247,0.95)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(232,228,221,0.8)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 2px 12px rgba(26,24,22,0.06)",
          }}
        >
          <svg width="18" height="18" fill="none" stroke="var(--ink)" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu overlay */}
      {open && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 50,
          background: "rgba(250,249,247,0.98)",
          backdropFilter: "blur(20px)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: "2.5rem",
        }} className="mobile-nav-overlay">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "2rem",
              fontWeight: 400,
              color: pathname === l.href ? "var(--accent)" : "var(--ink)",
              textDecoration: "none",
              letterSpacing: "-0.01em",
            }}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
