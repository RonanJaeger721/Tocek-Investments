"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { crops, varieties } from "@/lib/content";
import { Curve } from "./ribbon";
import { ArrowLink, cropSrc, label, photoAlt } from "./ui";

/** Small image on the ring, larger image in the middle. */
const wheel = [
  ["maize", "variety-zs265", "variety-zs265"],
  ["sorghum", "variety-macia", "field-sorghum"],
  ["sugar-beans", "variety-gloria", "field-gloria"],
  ["wheat", "field-grain", "field-harvest"],
  ["sunflower", "variety-peredovik", "variety-peredovik"],
  ["groundnuts", "variety-njiva", "variety-njiva"],
  ["pearl-millet", "variety-okashana", "variety-okashana"],
  ["soyabeans", "field-soya-pods", "field-soya"],
  ["cowpeas", "variety-cbc2", "variety-cbc2"],
  ["rhodes-grass", "field-rhodes", "field-rhodes"],
].map(([slug, small, large]) => ({ crop: crops.find((c) => c.slug === slug)!, small, large }));
const STEP = 360 / wheel.length;

/** The wheel of crops from the client's brochure cover, made to turn. */
export function CropWheel() {
  // `turn` keeps counting past a full circle so the wheel always takes the short way round.
  const [turn, setTurn] = useState(0);
  const active = ((turn % wheel.length) + wheel.length) % wheel.length;
  const { crop } = wheel[active];
  const start = useRef<{ x: number; y: number } | null>(null);
  // A swipe that ends on a link or button must not also press it.
  const swiped = useRef(false);
  const select = (i: number) => {
    const half = wheel.length / 2;
    setTurn(turn + ((((i - active + half) % wheel.length) + wheel.length) % wheel.length) - half);
  };
  const list = varieties.filter((v) => v.crop === crop.slug);
  return (
    <section className="wheel-section" id="seed-atlas">
      <div className="wheel-layout">
        <div className="wheel-copy">
          <div data-reveal>
            {label("The seed collection")}
            <h2>
              Different crops.
              <br />
              <em>Shared possibilities.</em>
            </h2>
          </div>
          <div className="wheel-info" aria-live="polite">
            <div key={crop.slug}>
              <h3>{crop.name}</h3>
              <p>{crop.description}</p>
              <div className="wheel-varieties">
                {list.map((v) => (
                  <Link key={v.slug} href={`/seeds/${v.crop}/${v.slug}`}>
                    {v.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="wheel-controls">
            <button aria-label="Previous crop" onClick={() => setTurn(turn - 1)}>
              <ArrowLeft size={20} />
            </button>
            <button aria-label="Next crop" onClick={() => setTurn(turn + 1)}>
              <ArrowRight size={20} />
            </button>
            <ArrowLink href="/seeds">See the full portfolio</ArrowLink>
          </div>
        </div>
        <div
          className="wheel"
          data-reveal="wheel"
          style={{ "--turn": `${-turn * STEP}deg` } as React.CSSProperties}
          onPointerDown={(e) => {
            swiped.current = false;
            start.current = { x: e.clientX, y: e.clientY };
          }}
          onClickCapture={(e) => {
            if (!swiped.current) return;
            swiped.current = false;
            e.preventDefault();
            e.stopPropagation();
          }}
          onPointerUp={(e) => {
            const from = start.current;
            start.current = null;
            if (!from) return;
            const dx = e.clientX - from.x;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - from.y)) {
              swiped.current = true;
              setTurn(turn + (dx < 0 ? 1 : -1));
            }
          }}
        >
          <Link className="wheel-centre" href={`/seeds/${crop.slug}`} aria-label={`Explore ${crop.name}`} draggable={false}>
            {wheel.map((w, i) => (
              <Image
                key={w.crop.slug}
                className={i === active ? "is-active" : ""}
                src={cropSrc(w.large)}
                alt={i === active ? photoAlt(w.large, w.crop.name) : ""}
                fill
                sizes="(max-width: 900px) 70vw, 420px"
                draggable={false}
              />
            ))}
            <span>
              <ArrowUpRight size={24} />
            </span>
          </Link>
          <div role="group" aria-label="Choose a crop">
            {wheel.map((w, i) => (
              <button
                key={w.crop.slug}
                aria-label={w.crop.name}
                aria-pressed={i === active}
                style={{ "--at": `${i * STEP}deg`, "--i": i } as React.CSSProperties}
                onClick={() => select(i)}
              >
                <Image src={cropSrc(w.small)} alt="" fill sizes="130px" draggable={false} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <Curve fill="var(--ivory)" mirror />
    </section>
  );
}
