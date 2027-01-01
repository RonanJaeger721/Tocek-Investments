"use client";
import { useEffect, useRef } from "react";
import { varieties } from "@/lib/content";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A still section edge with the sweep of the Zadzamatura ribbon. `fill` is the colour of the neighbouring section. */
export function Curve({ fill, at = "bottom", mirror = false }: { fill: string; at?: "top" | "bottom"; mirror?: boolean }) {
  return (
    <svg className={`curve curve-${at} ${mirror ? "is-mirrored" : ""}`} viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0,64 C360,116 1080,12 1440,64 V130 H0 Z" fill={fill} />
    </svg>
  );
}

const names = varieties.map((v) => v.name).join("   ·   ");

/** The logo's ribbon at page scale. The variety names travel along it with the scroll. */
export function VarietyRibbon() {
  const root = useRef<HTMLDivElement>(null);
  const text = useRef<SVGTextPathElement>(null);
  useEffect(() => {
    const el = root.current, line = text.current;
    if (!el || !line || still()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      if (box.bottom < -50 || box.top > innerHeight + 50) return;
      const p = (innerHeight - box.top) / (innerHeight + box.height);
      line.setAttribute("startOffset", String(120 - p * 1700));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, []);
  return (
    <div className="ribbon" ref={root} role="img" aria-label={`Zadzamatura varieties: ${varieties.map((v) => v.name).join(", ")}`}>
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <path id="ribbon-line" d="M-1900,196 H-60 C330,290 960,40 1500,132 H4200" />
        </defs>
        <path className="ribbon-fold" d="M-40,112 C330,206 960,-44 1480,48 L1480,206 C960,114 330,364 -40,270 Z" />
        <path className="ribbon-face" d="M-40,120 C330,214 960,-36 1480,56 L1480,196 C960,104 330,354 -40,260 Z" />
        <text dy="16">
          <textPath href="#ribbon-line" startOffset="-500" ref={text}>
            {`${names}   ·   ${names}`}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
