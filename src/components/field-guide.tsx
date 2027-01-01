"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, Search } from "lucide-react";
import { crops, varieties } from "@/lib/content";
import { mapViewBox, pins, provinces } from "@/lib/zimbabwe";
import { Curve } from "./ribbon";
import { cropSrc, label } from "./ui";

export function VarietyGuide() {
  const [selected, setSelected] = useState("maize");
  const [query, setQuery] = useState("");
  const crop = crops.find(c => c.slug === selected)!;
  const matches = varieties.filter(v => v.crop === selected && `${v.name} ${v.description} ${(v.traits || []).join(" ")}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <section className="variety-guide container" aria-label="Explore seed varieties">
    <div className="guide-intro">{label("The variety guide")}<h2>One field.<br/><em>Many possibilities.</em></h2><p>Select a crop to explore the varieties in our product information. Your agronomist can help confirm suitability for your location and season.</p></div>
    <div className="guide-workspace">
      <div className="guide-rail" role="group" aria-label="Choose a crop">{crops.filter(c => varieties.some(v => v.crop === c.slug)).map(c => <button key={c.slug} aria-pressed={selected === c.slug} onClick={() => {setSelected(c.slug);setQuery("");}}>{c.name}<ArrowUpRight size={16}/></button>)}</div>
      <div className="guide-content">
        <div className="guide-crop-head"><div><span className="eyebrow">{crop.group} / {crop.botanical}</span><h3>{crop.name}</h3></div><label className="searchbox"><Search size={17}/><span className="sr-only">Search within selected crop</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a variety"/></label></div>
        <div aria-live="polite" className="guide-results">{matches.length ? matches.map(v => <article className={`guide-variety ${v.photo ? "has-photo" : ""}`} key={v.slug}>{v.photo && <Image className={`guide-photo ${v.photo.startsWith("pack-") ? "is-pack" : ""}`} src={cropSrc(v.photo)} alt={`${v.name} ${crop.name.toLowerCase()}`} width={150} height={190}/>}<div><span className="eyebrow">ZADZAMATURA / {crop.name}</span><h4>{v.name}</h4>{v.maturity && <p className="days-first"><b>{v.maturity}</b> to maturity</p>}<p>{v.description}</p></div><dl>{v.yieldPotential && <div><dt>Published yield potential</dt><dd>{v.yieldPotential}</dd></div>}{v.seedRate && <div><dt>Published seed rate</dt><dd>{v.seedRate}</dd></div>}{v.regions && <div><dt>Recommended for</dt><dd>{v.regions}</dd></div>}</dl>{v.traits && <ul className="guide-traits">{v.traits.map(t => <li key={t}>{t}</li>)}</ul>}<Link className="arrow-link" href={`/seeds/${v.crop}/${v.slug}`}>Explore {v.name}<ArrowUpRight size={17}/></Link></article>) : <p>No matching variety. Try another name or choose a different crop.</p>}</div>
        <p className="guide-source">Source: Zadzamatura product brochure and crop information. Published yield potential is not a guarantee. Confirm current specifications, local suitability and availability with the agronomy team.</p>
      </div>
    </div>
  </section>;
}

const team = [
  {region:"Harare",name:"Dumi Sibanda",role:"Sales Agronomist",phones:["+263 772 363 097"]},
  {region:"Matabeleland",name:"Ayanda Mavolwane",role:"Sales & Marketing Agronomist",phones:["+263 779 966 424"]},
  {region:"Midlands",name:"Takawira Mamwadi",role:"Sales Agronomist",phones:["+263 772 772 331"]},
  {region:"Masvingo",name:"Henry Gasva",role:"Sales Agronomist",phones:["+263 778 494 438","+263 713 688 644"]},
  {region:"Manicaland",name:"John Mashava",role:"Sales Agronomist",phones:["+263 772 521 043"]},
  {region:"Mashonaland Central",name:"Deliverance Musiyiwa",role:"Sales & Marketing Agronomist",phones:["+263 782 805 522"]},
  {region:"Mashonaland East",name:"Oscar Machaka",role:"Sales Agronomist",phones:["+263 775 856 910"]},
  {region:"Mashonaland West",name:"Thulani Kuziya",role:"Sales Agronomist",phones:["+263 773 726 454","+263 715 146 728"]},
];
export function RegionalTeam() {
  const [region, setRegion] = useState("Harare");
  const person = team.find((p) => p.region === region)!;
  return (
    <section className="regional" id="regional-team">
      <Curve fill="var(--page)" at="top" />
      <div className="container regional-layout">
        <div className="regional-copy">
          <div data-reveal>
            {label("Closer to your field")}
            <h2>
              Local roots.
              <br />
              <em>A direct connection.</em>
            </h2>
            <p>Touch your part of the map and speak with the agronomist who knows it.</p>
          </div>
          <label htmlFor="region-choice">Your region</label>
          <select id="region-choice" value={region} onChange={(e) => setRegion(e.target.value)}>
            {team.map((p) => (
              <option key={p.region}>{p.region}</option>
            ))}
          </select>
          <div className="regional-person" aria-live="polite">
            <div key={person.region}>
              <h3>{person.name}</h3>
              <p>
                {person.role}, {person.region}
              </p>
              {person.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/ /g, "")}`}>
                  <Phone size={18} aria-hidden="true" />
                  {phone}
                </a>
              ))}
            </div>
          </div>
        </div>
        {/* The select above offers the same choice to keyboard and screen reader users. */}
        <svg className="regional-map" viewBox={mapViewBox} aria-hidden="true" data-reveal="map">
          {provinces.map((p, i) => (
            <path key={i} d={p.d} className={p.region === region ? "is-active" : ""} style={{ "--i": i } as React.CSSProperties} onClick={() => setRegion(p.region)}>
              <title>{p.region}</title>
            </path>
          ))}
          <g className="regional-pin" style={{ transform: `translate(${pins[region][0]}px, ${pins[region][1]}px)` }}>
            <circle className="regional-pulse" r="9" />
            <path d="M0,0 C-13,-15 -13,-34 0,-37 C13,-34 13,-15 0,0 Z" />
            <circle cy="-23" r="5" />
          </g>
        </svg>
      </div>
      <Curve fill="var(--page)" mirror />
    </section>
  );
}
