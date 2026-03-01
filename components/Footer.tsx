"use client";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0B0B0B",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        padding: "24px var(--grid-padding)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div
        style={{
          maxWidth: "var(--grid-max-width)",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-caption)",
            letterSpacing: "0.05em",
            opacity: 0.4,
            margin: 0,
            color: "#fff",
          }}
        >
          &copy; 2026 CLEARHAVEN AI
        </p>
        <div
          className="footer-links"
          style={{ display: "flex", gap: "0", flexWrap: "wrap" }}
        >
          {["SYSTEMS", "INFRASTRUCTURE", "DOCS", "CONTACT"].map((link, i, arr) => (
            <a
              key={link}
              href="#"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-nav)",
                letterSpacing: "0.05em",
                opacity: 0.5,
                color: "#fff",
                textDecoration: "none",
                padding: "4px 12px",
                borderRight:
                  i < arr.length - 1
                    ? "1px solid rgba(255,255,255,0.15)"
                    : "none",
                transition: "none",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.opacity = "0.5";
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
