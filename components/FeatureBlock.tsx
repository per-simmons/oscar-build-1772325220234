"use client";

interface FeatureBlockProps {
  number: string;
  title: string;
  body: string;
}

export default function FeatureBlock({ number, title, body }: FeatureBlockProps) {
  return (
    <div
      className="feature-block"
      style={{
        padding: "24px",
        opacity: 0,
        transform: "translateY(20px)",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-block-number)",
          fontWeight: 700,
          letterSpacing: "0.05em",
          display: "block",
          marginBottom: "8px",
        }}
      >
        {number}
      </span>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-block-title)",
          fontWeight: 600,
          lineHeight: 1.2,
          letterSpacing: "0.02em",
          marginBottom: "12px",
        }}
      >
        {title}
      </h3>
      <div
        style={{
          width: "100%",
          height: "1px",
          background: "#000",
          marginBottom: "16px",
        }}
      />
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          lineHeight: 1.6,
          letterSpacing: "0.03em",
          margin: 0,
          color: "rgba(0,0,0,0.8)",
        }}
      >
        {body}
      </p>
    </div>
  );
}
