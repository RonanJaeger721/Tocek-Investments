"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cropSrc, label } from "./ui";
import { Curve } from "./ribbon";

const steps = [
  { image: "field-grain", stage: "The seed", title: "Potential, in the hand.", text: "Every season starts here, with grain small enough to hold.", alt: "A hand holding wheat grain above a ripe field", position: "62% 82%" },
  { image: "field-sunflower", stage: "The growth", title: "A beginning takes root.", text: "Then come the green weeks, row after row in red soil.", alt: "Rows of young Peredovik sunflower on red soil", position: "56% 50%" },
  { image: "field-soya-pods", stage: "The promise", title: "The plant starts to fill.", text: "Pods form, and the field begins to show what it could give.", alt: "Green soya bean pods filling on the plant", position: "50% 45%" },
  { image: "field-harvest", stage: "The harvest", title: "A wider possibility.", text: "One seed has become a field, ready to be gathered in.", alt: "A ripe wheat field running up to a line of hills", position: "50% 60%" },
];
const LIVE = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Scroll position drives the story, so it runs forwards and backwards with the
 * reader. The pinned layout is CSS only: without scripting, with reduced motion
 * or on very short screens the same four frames are an ordinary gallery.
 */
export function SeedStory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = root.current;
    const query = matchMedia(LIVE);
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!query.matches) return;
      const box = el.getBoundingClientRect();
      const travel = box.height - innerHeight;
      const p = clamp(-box.top / travel) * (steps.length - 1);
      el.style.setProperty("--story", String(p / (steps.length - 1)));
      el.querySelectorAll<HTMLElement>(".story-frame").forEach((f, i) => {
        const raw = clamp((p - (i - 1) - 0.2) / 0.6);
        const r = i === 0 ? 1 : raw * raw * (3 - 2 * raw);
        f.style.setProperty("--grow", String(r));
        f.style.setProperty("--drift", String(clamp((p - i + 1) / 2)));
      });
      setActive(Math.round(p));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    query.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      query.removeEventListener("change", request);
    };
  }, []);
  const go = (i: number) => {
    const el = root.current;
    if (!el || !matchMedia(LIVE).matches) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((el.offsetHeight - innerHeight) * i) / (steps.length - 1), behavior: "smooth" });
  };
  return (
    <section className="story" ref={root} aria-labelledby="seed-story-title">
      <Curve fill="var(--ivory)" at="top" />
      <div className="story-stage">
        <div className="story-copy">
          {label("From seed to harvest")}
          <h2 id="seed-story-title">
            A single seed.
            <br />
            <em>So much ahead.</em>
          </h2>
          <ol className="story-steps">
            {steps.map((s, i) => (
              <li key={s.stage} className={active === i ? "is-active" : i < active ? "is-past" : ""}>
                <button onClick={() => go(i)} aria-current={active === i ? "step" : undefined}>
                  {s.stage}
                </button>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="story-frames">
          {steps.map((s) => (
            <figure className="story-frame" key={s.stage}>
              <Image src={cropSrc(s.image)} alt={s.alt} fill sizes="(max-width: 900px) 100vw, 58vw" quality={85} style={{ objectPosition: s.position }} />
              <figcaption>
                <span>{s.stage}</span>
                {s.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
