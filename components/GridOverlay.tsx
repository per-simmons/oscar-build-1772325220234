"use client";

export default function GridOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0"
      style={{
        zIndex: 1,
        background: `
          repeating-linear-gradient(
            90deg,
            rgba(0,0,0,0.06) 0px,
            rgba(0,0,0,0.06) 1px,
            transparent 1px,
            transparent 80px
          ),
          repeating-linear-gradient(
            0deg,
            rgba(0,0,0,0.06) 0px,
            rgba(0,0,0,0.06) 1px,
            transparent 1px,
            transparent 80px
          ),
          repeating-linear-gradient(
            90deg,
            rgba(0,0,0,0.12) 0px,
            rgba(0,0,0,0.12) 1px,
            transparent 1px,
            transparent 320px
          ),
          repeating-linear-gradient(
            0deg,
            rgba(0,0,0,0.12) 0px,
            rgba(0,0,0,0.12) 1px,
            transparent 1px,
            transparent 320px
          )
        `,
      }}
    />
  );
}
