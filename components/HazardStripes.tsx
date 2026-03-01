"use client";

export default function HazardStripes({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        background: `repeating-linear-gradient(
          45deg,
          #000 0px,
          #000 8px,
          #fff 8px,
          #fff 16px
        )`,
        ...style,
      }}
    />
  );
}
