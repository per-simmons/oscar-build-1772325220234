"use client";

import { useState } from "react";

const links = ["SYSTEMS", "INFRASTRUCTURE", "DOCS", "CONTACT"];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100% - 2rem)",
          maxWidth: "1200px",
          height: "var(--nav-height)",
          zIndex: 100,
          background: "#0B0B0B",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
        }}
      >
        <span
          className="text-white tracking-widest"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "16px",
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          CLEARHAVEN
        </span>

        {/* Desktop links with vertical dividers */}
        <div
          className="nav-links-desktop"
          style={{ display: "flex", alignItems: "center", gap: 0 }}
        >
          {links.map((link, i) => (
            <a
              key={link}
              href="#"
              className="text-white no-underline"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-nav)",
                letterSpacing: "0.05em",
                padding: "8px 16px",
                opacity: 0.9,
                borderRight:
                  i < links.length - 1
                    ? "1px solid rgba(255,255,255,0.15)"
                    : "none",
                transition: "none",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.opacity = "0.9";
              }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA button */}
        <button
          className="nav-cta-desktop"
          style={{
            display: "block",
            background: "#fff",
            color: "#000",
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-nav)",
            letterSpacing: "0.05em",
            padding: "10px 24px",
            border: "1px solid #fff",
            cursor: "pointer",
            transition: "none",
            textTransform: "uppercase",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = "transparent";
            el.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = "#fff";
            el.style.color = "#000";
          }}
        >
          EXPLORE THE SYSTEM
        </button>

        {/* Hamburger button — mobile only */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "4px",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <line x1="3" y1="6" x2="21" y2="6" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="3" y1="12" x2="21" y2="12" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="3" y1="18" x2="21" y2="18" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        </button>
      </nav>

      {/* Full-screen mobile overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#000000",
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "32px",
          }}
        >
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{
              position: "absolute",
              top: "16px",
              right: "var(--grid-padding)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <line x1="4" y1="4" x2="20" y2="20" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="20" y1="4" x2="4" y2="20" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </button>

          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-white no-underline"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "24px",
                letterSpacing: "0.1em",
                transition: "none",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
