"use client";

import { useState, useEffect, useRef } from "react";
import "./axc.css";

/* ============================================================
   DATA CONFIGURATION
   ============================================================ */
const SERVICES = [
  {
    key: "a",
    letter: "A",
    label: "Air Freight",
    sub: "& Courier Services",
    icon: "✈️",
    iconDir: "left",
    mini: ["☁️", "★"],
    bgImage:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1400&q=85",
  },
  {
    key: "x",
    letter: "X",
    items: [
      { name: "B2B Market Place", soon: true },
      { name: "B2C Market Place", soon: true },
    ],
    icon: "🏪",
    iconDir: "bottom",
    mini: ["💳", "📦"],
    bgImage:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1400&q=85",
  },
  {
    key: "c",
    letter: "C",
    label: "Ocean Freight",
    sub: "FCL / LCL",
    icon: "🚢",
    iconDir: "right",
    mini: ["🌊", "⚓"],
    bgImage:
      "https://images.unsplash.com/photo-1559297434-fae8a1916a79?w=1400&q=85",
  },
];

const COUNTRIES = [
  { key: "us", flag: "🇺🇸", name: "United States" },
  { key: "ca", flag: "🇨🇦", name: "Canada" },
  { key: "pk", flag: "🇵🇰", name: "Pakistan" },
];

/* ============================================================
   SERVICE COLUMN COMPONENT
   ============================================================ */
function ServiceCol({ svc, onHoverEnter, onHoverLeave }) {
  const iconRef = useRef(null);
  const m1Ref = useRef(null);
  const m2Ref = useRef(null);
  const bigLetterRef = useRef(null);

  /* Once the xIntro animation finishes, clear it so hover scale works freely */
  useEffect(() => {
    if (svc.key !== "x") return;
    const el = bigLetterRef.current;
    if (!el) return;
    const onEnd = () => {
      el.style.animation = "none";
      el.style.transform = "";   // ← clear inline transform so CSS hover can win
    };
    el.addEventListener("animationend", onEnd, { once: true });
    return () => el.removeEventListener("animationend", onEnd);
  }, [svc.key]);

  /* Re-trigger fly-in animations on every mouse enter */
  const handleMouseEnter = () => {
    [iconRef.current, m1Ref.current, m2Ref.current].forEach((el) => {
      if (!el) return;
      el.style.animation = "none";
      void el.offsetHeight; // force reflow
      el.style.animation = "";
    });
    onHoverEnter(svc.key);
  };

  return (
    <div
      id={`col-${svc.key}`}
      className="letter-col"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onHoverLeave}
    >
      {/* Big letter — wrap handles sizing, span handles transform */}
      <div className="big-letter-wrap">
        <span ref={bigLetterRef} className="big-letter">{svc.letter}</span>
      </div>

      {/* Animated icon stage */}
      <div className="icon-stage">
        <span ref={iconRef} className={`fly-icon dir-${svc.iconDir}`}>
          {svc.icon}
        </span>
        <span ref={m1Ref} className="mini-icon m1">
          {svc.mini[0]}
        </span>
        <span ref={m2Ref} className="mini-icon m2" style={{ fontSize: 11 }}>
          {svc.mini[1]}
        </span>
      </div>

      {/* Service label */}
      <div className="label-block">
        {svc.items ? (
          svc.items.map((item, i) => (
            <div
              key={item.name}
              className="label-item-group"
              style={i > 0 ? { marginTop: 5 } : undefined}
            >
              <span className="label-main">{item.name}</span>
              {item.soon && <span className="coming-pill">Coming Soon</span>}
            </div>
          ))
        ) : (
          <>
            <span className="label-main">{svc.label}</span>
            {svc.sub && <span className="label-sub">{svc.sub}</span>}
          </>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN PAGE COMPONENT
   ============================================================ */
export default function AXCIntroPage() {
  const [selected, setSelected] = useState(null);
  const [activeBg, setActiveBg] = useState(null);

  const getBgClass = (svc) => {
    const classes = ["bg-layer"];
    if (activeBg === svc.key) classes.push("bg-active");
    return classes.join(" ");
  };

  return (
    <main className="axc-page">

      {/* ── Background image layers (one per service) ── */}
      {SERVICES.map((svc) => (
        <div
          key={svc.key}
          className={getBgClass(svc)}
          style={{ backgroundImage: `url('${svc.bgImage}')` }}
        />
      ))}

      {/* Dark cinematic overlay */}
      <div className="bg-overlay" />

      {/* Ambient glows */}
      <div className="deco-circle dc1" />
      <div className="deco-circle dc2" />
      <div className="deco-circle dc3" />

      {/* Subtle grid */}
      <div className="grid-overlay" />

      {/* Corner labels */}
      <div className="corner-brand">AXC Global</div>
      <div className="corner-status">
        <span className="status-dot" />
        Live
      </div>

      {/* ── Main content (Centered) ── */}
      <div className="axc-main">
        <p className="tagline">Global Logistics &amp; Commerce Platform</p>

        {/* A · X · C letters row */}
        <div className="letters-row">
          {SERVICES.map((svc) => (
            <ServiceCol
              key={svc.key}
              svc={svc}
              onHoverEnter={(key) => setActiveBg(key)}
              onHoverLeave={() => setActiveBg(null)}
            />
          ))}
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="axc-footer">
        {/* Divider */}
        <div className="divider" />

        <p className="section-eyebrow">Select Country for Service</p>

        {/* Country selectors */}
        <div className="countries-row">
          {COUNTRIES.map((c) => (
            <button
              key={c.key}
              id={`country-${c.key}`}
              className={`country-btn${selected === c.key ? " selected" : ""}`}
              onClick={() =>
                setSelected((prev) => (prev === c.key ? null : c.key))
              }
            >
              <div className="flag-wrap">
                <div className="flag-inner">{c.flag}</div>
                <div className="check-mark">✓</div>
              </div>
              <span className="country-name">{c.name}</span>
            </button>
          ))}
        </div>

        <button className="skip-link">Skip Intro</button>
      </div>
    </main>
  );
}
