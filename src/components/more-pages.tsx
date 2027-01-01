"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import media from "../../content/media.json";
import { company, faqs, mapsUrl, stockists } from "@/lib/content";
import { markets, neighbours, regionViewBox } from "@/lib/region";
import { ArrowLink, ButtonLink, cropSrc, label, photoAlt } from "./ui";

const mapSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${q} Zimbabwe`)}`;

export function StockistList() {
  return (
    <section className="container stockists">
      <div className="stockists-intro" data-reveal>
        <h2>
          Ask for Zadzamatura <em>by name.</em>
        </h2>
        <p>Look for the red ribbon on the pack. Stock differs from branch to branch, so call the shop before you travel.</p>
        <ArrowLink href="/about/our-team">Ask your regional agronomist</ArrowLink>
      </div>
      <ul>
        {stockists.map((s) => (
          <li key={s.name} data-reveal>
            <a href={mapSearch(s.name)} target="_blank" rel="noreferrer">
              <h3>{s.name}</h3>
              <span>{s.where}</span>
              <span className="stockist-map">
                <MapPin size={18} aria-hidden="true" />
                Find a branch
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="stockists-depot">
        <div>
          <h2>Or come to us.</h2>
          <p>{company.address}</p>
        </div>
        <a className="button" href={mapsUrl} target="_blank" rel="noreferrer">
          <span>Open in Google Maps</span>
          <MapPin size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function MediaGallery() {
  const withPhotos = media.albums.filter((a) => a.photos.length);
  const coming = media.albums.filter((a) => !a.photos.length);
  return (
    <section className="container media">
      {withPhotos.map((album) => (
        <div key={album.title}>
          <h2>{album.title}</h2>
          <div className="media-grid">
            {album.photos.map((p) => (
              <figure key={p.image} data-reveal>
                <Image src={cropSrc(p.image)} alt={photoAlt(p.image, p.caption)} width={900} height={900} sizes="(max-width: 760px) 92vw, 32vw" quality={90} />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
      {coming.length > 0 && (
        <div className="media-events">
          <div>
            <h2>At our events</h2>
            <p>Photographs from these events will be added here.</p>
          </div>
          <ul>
            {coming.map((a) => (
              <li key={a.title}>
                <h3>{a.title}</h3>
                {"note" in a && <span>{a.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function FaqList() {
  return (
    <section className="container contact-faq faq-page">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            {f.q}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{f.a}</p>
          {f.href.startsWith("http") ? (
            <a className="arrow-link" href={f.href} target="_blank" rel="noreferrer">
              <span>{f.link}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ) : (
            <ArrowLink href={f.href}>{f.link}</ArrowLink>
          )}
        </details>
      ))}
      <div className="faq-more">
        <h2>Still have a question?</h2>
        <ButtonLink href="/contact">Ask the team</ButtonLink>
      </div>
    </section>
  );
}

export function RegionMap() {
  const [active, setActive] = useState("Zimbabwe");
  return (
    <div className="region">
      <svg viewBox={regionViewBox} aria-hidden="true">
        {neighbours.map((d, i) => (
          <path key={i} className="region-near" d={d} />
        ))}
        {markets.map((m) => (
          <path key={m.name} className={`region-market ${active === m.name ? "is-active" : ""}`} d={m.d} onClick={() => setActive(m.name)}>
            <title>{m.name}</title>
          </path>
        ))}
        {markets.map((m) => (
          <g key={m.name} className="region-pin" transform={`translate(${m.at[0]} ${m.at[1]})`}>
            <circle r={active === m.name ? 13 : 8} />
          </g>
        ))}
      </svg>
      <div className="region-list" role="group" aria-label="Countries where Zadzamatura is present">
        {markets.map((m) => (
          <button key={m.name} aria-pressed={active === m.name} onClick={() => setActive(m.name)} onMouseEnter={() => setActive(m.name)} onFocus={() => setActive(m.name)}>
            {m.name}
          </button>
        ))}
        <p aria-live="polite">{active === "Zimbabwe" ? "Our home. Seed is processed and packed at Mount Hampden, Harare." : `For seed supply and partnerships in ${active}, talk to our team in Harare.`}</p>
        {active === "Zimbabwe" ? (
          <a className="arrow-link light" href={mapsUrl} target="_blank" rel="noreferrer">
            <span>Open in Google Maps</span>
            <MapPin size={17} aria-hidden="true" />
          </a>
        ) : (
          <ArrowLink light href="/contact?interest=International%20partnerships">
            Make an enquiry
          </ArrowLink>
        )}
      </div>
    </div>
  );
}

export function CareersIntro() {
  const areas = [
    ["Agronomy and sales", "Advising farmers and retailers in the regions, before planting and through the season."],
    ["Seed production", "Working with the contracted growers who produce our seed crops."],
    ["Processing and packing", "Preparing and packing seed at Mount Hampden."],
    ["Research", "Comparing varieties and observing crops in the field."],
  ];
  return (
    <section className="container careers">
      <div data-reveal>
        {label("Working with us")}
        <h2>
          Grow something <em>with us.</em>
        </h2>
        <p>Openings will be listed on this page. You can also introduce yourself at any time: tell us what you do, where you are and the kind of work you want.</p>
        <ButtonLink href="/contact?interest=Careers">Introduce yourself</ButtonLink>
      </div>
      <dl>
        {areas.map(([t, d]) => (
          <div key={t} data-reveal>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
