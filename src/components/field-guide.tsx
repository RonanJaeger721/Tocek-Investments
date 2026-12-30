"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, MapPin, Search } from "lucide-react";
import { crops, varieties } from "@/lib/content";
import { Photo, label } from "./ui";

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
        <div aria-live="polite" className="guide-results">{matches.length ? matches.map(v => <article className="guide-variety" key={v.slug}><div><span className="eyebrow">ZADZAMATURA / {crop.name}</span><h4>{v.name}</h4><p>{v.description}</p></div><dl>{v.maturity && <div><dt>Physiological maturity</dt><dd>{v.maturity}</dd></div>}{v.yieldPotential && <div><dt>Published yield potential</dt><dd>{v.yieldPotential}</dd></div>}{v.seedRate && <div><dt>Published seed rate</dt><dd>{v.seedRate}</dd></div>}{v.regions && <div><dt>Recommended for</dt><dd>{v.regions}</dd></div>}</dl>{v.traits && <ul className="guide-traits">{v.traits.map(t => <li key={t}>{t}</li>)}</ul>}<Link className="arrow-link" href={`/seeds/${v.crop}/${v.slug}`}>Explore {v.name}<ArrowUpRight size={17}/></Link></article>) : <p>No matching variety. Try another name or choose a different crop.</p>}</div>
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
  const person = team.find(p => p.region === region)!;
  return <section className="regional-team container" id="regional-team">
    <div className="regional-intro" data-reveal>{label("Closer to your field")}<h2>Local knowledge.<br/><em>A direct connection.</em></h2><p>Choose your region and speak with an agronomist about seed selection, product information and your next season.</p><label htmlFor="region-choice">Your region</label><select id="region-choice" value={region} onChange={e=>setRegion(e.target.value)}>{team.map(p=><option key={p.region}>{p.region}</option>)}</select></div>
    <div className="regional-contact"><Photo name="field-harvest" alt="A ripe wheat field, photographed by Tocek"/><div className="regional-person" aria-live="polite"><span className="eyebrow"><MapPin size={14}/>{person.region}</span><h3>{person.name}</h3><p>{person.role}</p>{person.phones.map(phone=><a key={phone} href={`tel:${phone.replace(/ /g,"")}`}><Phone size={17}/>{phone}<ArrowUpRight size={16}/></a>)}</div></div>
  </section>;
}
