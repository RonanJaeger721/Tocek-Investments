"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { crops, varieties } from "@/lib/content";
import { ArrowLink, label } from "./ui";

const groups = ["Cereals", "Legumes", "Oilseeds"] as const;
const SCALE = 140;
const rows = varieties
  .flatMap((v) => {
    const crop = crops.find((c) => c.slug === v.crop)!;
    return (v.days || []).map((d) => ({ ...d, name: v.name, crop: crop.name, group: crop.group, href: `/seeds/${v.crop}/${v.slug}`, key: v.slug + (d.where || "") }));
  })
  .sort((a, b) => a.max - b.max || a.min - b.min);

/** Calendar arithmetic in UTC, so the result never shifts with the time zone. */
function after(date: string, days: number) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export function SeasonPlanner() {
  const [date, setDate] = useState("");
  const [group, setGroup] = useState<(typeof groups)[number]>("Cereals");
  useEffect(() => {
    const now = new Date();
    setDate(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`);
  }, []);
  const valid = /^20\d\d-\d\d-\d\d$/.test(date);
  const list = useMemo(() => rows.filter((r) => r.group === group), [group]);
  return (
    <section className="planner container" id="season-planner" aria-labelledby="planner-title">
      <div className="planner-intro" data-reveal>
        {label("The season planner")}
        <h2 id="planner-title">
          Plant today.
          <br />
          <em>Count the days.</em>
        </h2>
        <p>Choose a planting date to see when each variety could reach physiological maturity, using our published days.</p>
        <label className="planner-date">
          Planting date
          <input type="date" value={date} min="2020-01-01" max="2099-12-31" onChange={(e) => setDate(e.target.value)} />
        </label>
        <div className="filter-pills" role="group" aria-label="Choose a crop group">
          {groups.map((g) => (
            <button key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>
              {g}
            </button>
          ))}
        </div>
      </div>
      <div className="planner-board" data-reveal>
        <ol key={group}>
          {list.map((r, i) => (
            <li key={r.key} style={{ "--i": i, "--from": r.min / SCALE, "--to": r.max / SCALE } as React.CSSProperties}>
              <Link href={r.href}>
                <span className="planner-name">
                  <b>{r.name}</b>
                  {r.crop}
                  {r.where && `, ${r.where}`}
                </span>
                <span className="planner-track" aria-hidden="true">
                  <i />
                </span>
                <span className="planner-days">
                  <b>{r.min === r.max ? r.min : `${r.min}–${r.max}`} days</b>
                  {valid && (r.min === r.max ? after(date, r.min) : `${after(date, r.min).replace(/ \d{4}$/, "")} – ${after(date, r.max)}`)}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="planner-note">
          A guide, not a planting recommendation. Dates add the days in our product brochure to the date you choose. Actual maturity depends on altitude, season, weather and management, and Dande is a winter wheat. Confirm your timing with your agronomist.
        </p>
        <div className="planner-links">
          <ArrowLink href="/resources/product-guide">Open the variety guide</ArrowLink>
          <ArrowLink href="/contact#regional-team">Find your regional agronomist</ArrowLink>
        </div>
      </div>
    </section>
  );
}

/** A line of every named variety that travels with the reader's scroll. */
export function VarietyRibbon() {
  return (
    <nav className="ribbon" aria-label="All varieties">
      <div>
        {varieties.map((v) => (
          <Link key={v.slug} href={`/seeds/${v.crop}/${v.slug}`}>
            {v.name}
            <span>{crops.find((c) => c.slug === v.crop)!.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
