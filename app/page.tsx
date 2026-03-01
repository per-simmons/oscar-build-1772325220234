"use client";

import { useEffect, useRef, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NavBar from "@/components/NavBar";
import GridOverlay from "@/components/GridOverlay";
import FeatureBlock from "@/components/FeatureBlock";
import HazardStripes from "@/components/HazardStripes";
import Footer from "@/components/Footer";

const PointGlobe = lazy(() => import("@/components/PointGlobe"));

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    number: "01",
    title: "AUTONOMOUS AGENTS",
    body: "AI AGENTS THAT OPERATE INDEPENDENTLY ACROSS YOUR INFRASTRUCTURE, MAKING DECISIONS WITHOUT HUMAN BOTTLENECKS.",
  },
  {
    number: "02",
    title: "ZERO INTERVENTION",
    body: "SYSTEMS ENGINEERED TO SELF-HEAL, SELF-OPTIMIZE, AND SELF-DEPLOY. YOUR TEAM FOCUSES ON STRATEGY.",
  },
  {
    number: "03",
    title: "PRECISION SCALE",
    body: "FROM SINGLE WORKFLOWS TO ENTERPRISE-WIDE OPERATIONS, EVERY COMPONENT SCALES WITH MATHEMATICAL PRECISION.",
  },
  {
    number: "04",
    title: "BUILT TO LAST",
    body: "INFRASTRUCTURE DESIGNED FOR DECADES, NOT QUARTERS. NO TECHNICAL DEBT. NO SHORTCUTS.",
  },
];

function MicroDetail({ text, style }: { text: string; style: React.CSSProperties }) {
  return (
    <span
      style={{
        position: "absolute",
        fontFamily: "var(--font-mono)",
        fontSize: "10px",
        letterSpacing: "0.05em",
        color: "rgba(0,0,0,0.3)",
        ...style,
      }}
    >
      {text}
    </span>
  );
}

function RegistrationMark({ style }: { style: React.CSSProperties }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      style={{ position: "absolute", ...style }}
    >
      <line x1="6" y1="0" x2="6" y2="12" stroke="black" strokeWidth="0.5" opacity="0.3" />
      <line x1="0" y1="6" x2="12" y2="6" stroke="black" strokeWidth="0.5" opacity="0.3" />
      <circle cx="6" cy="6" r="2" fill="none" stroke="black" strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}

function CornerBracket({ corner, style }: { corner: "tl" | "tr" | "bl" | "br"; style: React.CSSProperties }) {
  const rotations = { tl: 0, tr: 90, bl: 270, br: 180 };
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      style={{ position: "absolute", transform: `rotate(${rotations[corner]}deg)`, ...style }}
    >
      <path d="M0 8 L0 0 L8 0" fill="none" stroke="black" strokeWidth="0.5" opacity="0.25" />
    </svg>
  );
}

export default function Home() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const featureSectionRef = useRef<HTMLElement>(null);
  const globeContainerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subBlocksRef = useRef<HTMLDivElement>(null);
  const featureHeadlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero headline — immediate, no animation per spec
      if (headlineRef.current) {
        gsap.set(headlineRef.current, { opacity: 1 });
      }

      // Sub-blocks staggered entrance
      if (subBlocksRef.current) {
        const blocks = subBlocksRef.current.children;
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.15,
            delay: 0.3,
            ease: "expo.out",
          }
        );
      }

      // Background color snap: mint → lilac
      ScrollTrigger.create({
        trigger: featureSectionRef.current,
        start: "top center",
        onEnter: () => {
          if (wrapperRef.current) {
            wrapperRef.current.style.backgroundColor = "#C79AFA";
          }
        },
        onLeaveBack: () => {
          if (wrapperRef.current) {
            wrapperRef.current.style.backgroundColor = "#E4F9F5";
          }
        },
      });

      // Globe parallax
      if (globeContainerRef.current) {
        gsap.to(globeContainerRef.current, {
          y: -200,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      // Feature headline — line-by-line translateY reveal
      if (featureHeadlineRef.current) {
        const lines = featureHeadlineRef.current.querySelectorAll(".line-inner");
        gsap.fromTo(
          lines,
          { yPercent: 100 },
          {
            yPercent: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: featureHeadlineRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Feature blocks stagger
      gsap.fromTo(
        ".feature-block",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".feature-grid",
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const featureHeadlineLines = [
    "AS SYSTEMS BECOME",
    "AUTONOMOUS, THE",
    "RULES CHANGE",
  ];

  return (
    <div
      ref={wrapperRef}
      style={{
        backgroundColor: "#E4F9F5",
        transition: "background-color 0ms",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <GridOverlay />
      <NavBar />

      {/* HERO SECTION */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "96px var(--grid-padding) 64px",
          maxWidth: "var(--grid-max-width)",
          margin: "0 auto",
        }}
      >
        {/* Micro-text details */}
        <MicroDetail text="48.8566°N 2.3522°E" style={{ bottom: 32, left: 0 }} />
        <MicroDetail text="v.2.1.0" style={{ top: 80, right: 0 }} />
        <MicroDetail text="SYS.AUTONOMY.CLR" style={{ bottom: 32, right: 0 }} />
        <MicroDetail text="2026.02.28" style={{ top: 140, left: 0 }} />

        {/* Registration marks */}
        <RegistrationMark style={{ top: 96, left: 0 }} />
        <RegistrationMark style={{ top: 96, right: 0 }} />
        <RegistrationMark style={{ bottom: 64, left: 0 }} />
        <RegistrationMark style={{ bottom: 64, right: 0 }} />

        {/* Corner brackets */}
        <CornerBracket corner="tl" style={{ top: 80, left: 16 }} />
        <CornerBracket corner="tr" style={{ top: 80, right: 16 }} />
        <CornerBracket corner="bl" style={{ bottom: 48, left: 16 }} />
        <CornerBracket corner="br" style={{ bottom: 48, right: 16 }} />

        {/* Caption label */}
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-caption)",
            letterSpacing: "0.05em",
            marginBottom: "32px",
            color: "var(--color-ink-muted)",
          }}
        >
          [ AUTONOMOUS AI INFRASTRUCTURE ]
        </span>

        {/* Hero headline — Space Grotesk, weight 700, spec copy */}
        <h1
          ref={headlineRef}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-hero)",
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            margin: 0,
            opacity: 0,
            maxWidth: "1100px",
            color: "#000",
          }}
        >
          SYSTEMS THAT
          <br />
          THINK FOR
          <br />
          THEMSELVES
        </h1>

        {/* Sub-blocks: 4-column bordered grid */}
        <div
          ref={subBlocksRef}
          className="sub-block-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0px",
            borderTop: "1px solid #000",
            marginTop: "48px",
          }}
        >
          {/* Text block 1 */}
          <div
            style={{
              padding: "16px",
              borderRight: "1px solid #000",
              opacity: 0,
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
                letterSpacing: "0.03em",
                color: "#333",
                margin: 0,
              }}
            >
              WE BUILD AUTONOMOUS AI INFRASTRUCTURE THAT OPERATES WITHOUT HUMAN
              INTERVENTION. EVERY COMPONENT IS ENGINEERED FOR PRECISION.
            </p>
          </div>

          {/* Text block 2 */}
          <div
            style={{
              padding: "16px",
              borderRight: "1px solid #000",
              opacity: 0,
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                lineHeight: 1.6,
                letterSpacing: "0.03em",
                color: "#333",
                margin: 0,
              }}
            >
              CLEARHAVEN DEPLOYS INTELLIGENT AGENTS ACROSS YOUR ENTIRE OPERATION.
              NO SUPERVISION REQUIRED.
            </p>
          </div>

          {/* QR Code block */}
          <div
            style={{
              padding: "16px",
              borderRight: "1px solid #000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0,
            }}
          >
            <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
              <rect x="5" y="5" width="25" height="25" fill="#000" />
              <rect x="70" y="5" width="25" height="25" fill="#000" />
              <rect x="5" y="70" width="25" height="25" fill="#000" />
              <rect x="10" y="10" width="15" height="15" fill="#E4F9F5" />
              <rect x="75" y="10" width="15" height="15" fill="#E4F9F5" />
              <rect x="10" y="75" width="15" height="15" fill="#E4F9F5" />
              <rect x="14" y="14" width="7" height="7" fill="#000" />
              <rect x="79" y="14" width="7" height="7" fill="#000" />
              <rect x="14" y="79" width="7" height="7" fill="#000" />
              <rect x="35" y="5" width="5" height="5" fill="#000" />
              <rect x="45" y="5" width="5" height="5" fill="#000" />
              <rect x="55" y="5" width="5" height="5" fill="#000" />
              <rect x="35" y="15" width="5" height="5" fill="#000" />
              <rect x="50" y="15" width="5" height="5" fill="#000" />
              <rect x="60" y="15" width="5" height="5" fill="#000" />
              <rect x="40" y="25" width="5" height="5" fill="#000" />
              <rect x="55" y="25" width="5" height="5" fill="#000" />
              <rect x="35" y="35" width="5" height="5" fill="#000" />
              <rect x="45" y="35" width="5" height="5" fill="#000" />
              <rect x="55" y="35" width="5" height="5" fill="#000" />
              <rect x="75" y="35" width="5" height="5" fill="#000" />
              <rect x="85" y="35" width="5" height="5" fill="#000" />
              <rect x="5" y="45" width="5" height="5" fill="#000" />
              <rect x="15" y="45" width="5" height="5" fill="#000" />
              <rect x="35" y="45" width="5" height="5" fill="#000" />
              <rect x="50" y="45" width="5" height="5" fill="#000" />
              <rect x="65" y="45" width="5" height="5" fill="#000" />
              <rect x="85" y="45" width="5" height="5" fill="#000" />
              <rect x="40" y="55" width="5" height="5" fill="#000" />
              <rect x="55" y="55" width="5" height="5" fill="#000" />
              <rect x="75" y="55" width="5" height="5" fill="#000" />
              <rect x="5" y="55" width="5" height="5" fill="#000" />
              <rect x="25" y="55" width="5" height="5" fill="#000" />
              <rect x="45" y="65" width="5" height="5" fill="#000" />
              <rect x="60" y="65" width="5" height="5" fill="#000" />
              <rect x="70" y="65" width="5" height="5" fill="#000" />
              <rect x="85" y="65" width="5" height="5" fill="#000" />
              <rect x="35" y="75" width="5" height="5" fill="#000" />
              <rect x="55" y="75" width="5" height="5" fill="#000" />
              <rect x="65" y="75" width="5" height="5" fill="#000" />
              <rect x="80" y="75" width="5" height="5" fill="#000" />
              <rect x="40" y="85" width="5" height="5" fill="#000" />
              <rect x="50" y="85" width="5" height="5" fill="#000" />
              <rect x="70" y="85" width="5" height="5" fill="#000" />
              <rect x="90" y="85" width="5" height="5" fill="#000" />
            </svg>
          </div>

          {/* CTA button block */}
          <div
            style={{
              padding: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0,
            }}
          >
            <button
              style={{
                background: "#000",
                color: "#fff",
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-nav)",
                letterSpacing: "0.05em",
                padding: "12px 32px",
                border: "1px solid #000",
                cursor: "pointer",
                transition: "none",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#fff";
                el.style.color = "#000";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#000";
                el.style.color = "#fff";
              }}
            >
              EXPLORE THE SYSTEM
            </button>
          </div>
        </div>

        {/* Hazard stripes */}
        <div style={{ marginTop: "24px", alignSelf: "flex-end" }}>
          <HazardStripes style={{ width: "120px", height: "40px" }} />
        </div>
      </section>

      {/* GLOBE SECTION WITH TEXT OVERLAY */}
      <div
        ref={globeContainerRef}
        style={{
          position: "relative",
          zIndex: 3,
          height: "60vh",
          marginTop: "-80px",
        }}
      >
        <Suspense fallback={<div style={{ width: "100%", height: "100%" }} />}>
          <PointGlobe
            className=""
          />
        </Suspense>

        {/* Globe text overlay */}
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            background: "rgba(228,249,245,0.7)",
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(2px)",
            padding: "16px 32px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.25rem, 3vw, 2rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: 0,
              color: "#000",
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            MACHINES DON&apos;T NEED INSPIRATION.
            <br />
            THEY NEED ARCHITECTURE.
          </p>
        </div>
      </div>

      {/* FEATURE SECTION (Purple) */}
      <section
        ref={featureSectionRef}
        style={{
          position: "relative",
          zIndex: 2,
          padding: "96px var(--grid-padding)",
          background: "#C79AFA",
        }}
      >
        <div
          style={{
            maxWidth: "var(--grid-max-width)",
            margin: "0 auto",
            position: "relative",
          }}
        >
          {/* Section caption */}
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-caption)",
              letterSpacing: "0.05em",
              display: "block",
              marginBottom: "32px",
              color: "var(--color-ink-muted)",
            }}
          >
            [ CORE SYSTEMS ]
          </span>

          {/* Feature headline — line-by-line translateY reveal */}
          <div
            ref={featureHeadlineRef}
            style={{ marginBottom: "64px", maxWidth: "900px" }}
          >
            {featureHeadlineLines.map((line, i) => (
              <div key={i} style={{ overflow: "hidden" }}>
                <span
                  className="line-inner"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-section)",
                    fontWeight: 700,
                    lineHeight: 1.0,
                    letterSpacing: "-0.02em",
                    color: "#000",
                    transform: "translateY(100%)",
                  }}
                >
                  {line}
                </span>
              </div>
            ))}
          </div>

          {/* Feature blocks grid */}
          <div
            className="feature-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "32px",
            }}
          >
            {features.map((f) => (
              <FeatureBlock key={f.number} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        style={{
          position: "relative",
          zIndex: 2,
          background: "#0B0B0B",
          padding: "96px var(--grid-padding)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--grid-max-width)",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              color: "#fff",
              marginBottom: "48px",
            }}
          >
            READY TO BUILD
            <br />
            THE MACHINE?
          </h2>
          <div
            className="cta-buttons"
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
            }}
          >
            <button
              style={{
                background: "transparent",
                color: "#fff",
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-nav)",
                letterSpacing: "0.05em",
                padding: "14px 32px",
                border: "1px solid #fff",
                cursor: "pointer",
                transition: "none",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#fff";
                el.style.color = "#000";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "transparent";
                el.style.color = "#fff";
              }}
            >
              CONTACT US
            </button>
            <button
              style={{
                background: "#fff",
                color: "#000",
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-nav)",
                letterSpacing: "0.05em",
                padding: "14px 32px",
                border: "1px solid #fff",
                cursor: "pointer",
                transition: "none",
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
              VIEW DOCUMENTATION
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
