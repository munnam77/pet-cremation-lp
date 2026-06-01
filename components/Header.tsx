"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { href: "/service", label: "サービス案内" },
    { href: "/price", label: "料金案内" },
    { href: "/voice", label: "お客様の声" },
    { href: "/faq", label: "よくある質問" },
    { href: "/contact", label: "お問い合わせ" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        boxShadow: scrolled ? "0 2px 20px rgba(30,42,53,0.08)" : "none",
        borderBottom: scrolled ? "1px solid #DDE4E8" : "none",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontFamily: "Noto Serif JP, serif", fontSize: 22, fontWeight: 600, color: "#1E2A35", letterSpacing: "0.08em" }}>
              そらへ。
            </span>
            <span style={{ fontSize: 10, color: "#6B9FA8", letterSpacing: "0.15em", marginTop: 2, fontWeight: 500 }}>
              PET FUNERAL SERVICE
            </span>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", gap: 32, alignItems: "center" }} className="hidden-mobile">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                style={{
                  textDecoration: "none",
                  color: "#1E2A35",
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                  transition: "color 0.2s",
                  padding: "4px 0",
                  borderBottom: "2px solid transparent",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#6B9FA8";
                  (e.target as HTMLElement).style.borderBottomColor = "#6B9FA8";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "#1E2A35";
                  (e.target as HTMLElement).style.borderBottomColor = "transparent";
                }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Phone + CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }} className="hidden-mobile">
            <a
              href="tel:0120-000-000"
              style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "flex-end" }}
            >
              <span style={{ fontSize: 10, color: "#6B7C8A", letterSpacing: "0.1em" }}>24時間受付中</span>
              <span style={{ fontSize: 20, fontWeight: 700, color: "#4A7A84", letterSpacing: "0.05em" }}>
                📞 0120-000-000
              </span>
            </a>
            <Link href="/contact" className="btn-primary" style={{ fontSize: 13, padding: "0.6rem 1.4rem" }}>
              無料相談
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              display: "none",
            }}
            className="show-mobile"
            aria-label="メニュー"
          >
            <div style={{ width: 24, height: 2, background: "#1E2A35", marginBottom: 6, borderRadius: 2 }} />
            <div style={{ width: 24, height: 2, background: "#1E2A35", marginBottom: 6, borderRadius: 2 }} />
            <div style={{ width: 24, height: 2, background: "#1E2A35", borderRadius: 2 }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "white", borderTop: "1px solid #DDE4E8", padding: "16px 24px 24px" }}>
          <a href="tel:0120-000-000" style={{ display: "block", textAlign: "center", fontSize: 20, fontWeight: 700, color: "#4A7A84", marginBottom: 16, textDecoration: "none" }}>
            📞 0120-000-000
          </a>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMenuOpen(false)}
              style={{ display: "block", padding: "14px 0", borderBottom: "1px solid #DDE4E8", color: "#1E2A35", textDecoration: "none", fontSize: 15 }}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary" style={{ display: "block", textAlign: "center", marginTop: 16 }} onClick={() => setMenuOpen(false)}>
            無料相談はこちら
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
