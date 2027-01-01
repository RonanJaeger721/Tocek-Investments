import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { crops, topSellers } from "@/lib/content";
import { ArrowLink, ButtonLink, cropSrc, label, Photo } from "./ui";

/** Every answer comes from the client's brochure, packs, team list or company profile. */
const reasons = [
  {
    q: "How soon will it mature?",
    figure: "75 days",
    a: "That is where our range starts, with CBC2 cowpeas. Okashana pearl millet follows at 85 days and NUA45 sugar beans at 90. We print the days for our varieties, so you can plan around your rains.",
    href: "/#season-planner",
    link: "Plan your season",
  },
  {
    q: "What if the rains are poor?",
    figure: "Drought tolerant",
    a: "CBC2 is very drought tolerant, Macia is ideal for drought-prone areas, and ZS265 maize is a top performer in dry areas and low nitrogen soils.",
    href: "/resources/product-guide",
    link: "Compare varieties",
  },
  {
    q: "Is it only maize?",
    figure: `${crops.length} crops`,
    a: "Maize, sorghum, millets, beans, cowpeas, soya, groundnuts, sunflower, wheat and pasture, all from one seed house. Small grains are a main part of our work, not an extra.",
    href: "/seeds",
    link: "Browse by crop",
  },
  {
    q: "Who do I call when I need help?",
    figure: "A real person",
    a: "Each region has a named agronomist with a direct phone number. Ask before you plant and while the crop is growing.",
    href: "/about/our-team",
    link: "Find your agronomist",
  },
  {
    q: "Can I start small?",
    figure: "From 2 kg",
    a: "Our small grain, cowpea and sunflower seed comes in 2 kg packs, with 5 kg packs of cowpeas and sunflower for a bigger field.",
    href: "/top-sellers",
    link: "See the packs",
  },
  {
    q: "Where does the seed come from?",
    figure: "Grown here",
    a: "Zimbabwean growers produce our seed under contract. We process and pack it at Mount Hampden, outside Harare.",
    href: "/solutions/seed-production",
    link: "How we produce seed",
  },
];

export function WhyUs() {
  return (
    <section className="why container" id="why" aria-labelledby="why-title">
      <div className="why-intro" data-reveal>
        {label("Why choose Zadzamatura")}
        <h2 id="why-title">
          Before you buy any seed,
          <br />
          <em>ask these six questions.</em>
        </h2>
        <p>Put them to us, and to anyone else selling you seed. Here are our answers.</p>
      </div>
      <ol className="why-list">
        {reasons.map((r) => (
          <li key={r.q} data-reveal>
            <h3>{r.q}</h3>
            <strong>{r.figure}</strong>
            <div>
              <p>{r.a}</p>
              <ArrowLink href={r.href}>{r.link}</ArrowLink>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TopSellers({ page = false }: { page?: boolean }) {
  return (
    <section className={`shelf ${page ? "is-page" : ""}`} aria-labelledby="shelf-title">
      <div className="container">
        <div className="shelf-head" data-reveal>
          <h2 id="shelf-title">
            Top selling <em>products.</em>
          </h2>
          {!page && <ArrowLink href="/top-sellers">See all the packs</ArrowLink>}
        </div>
        <ul className="shelf-row">
          {topSellers.map((v) => {
            const crop = crops.find((c) => c.slug === v.crop)!;
            return (
              <li key={v.slug} data-reveal>
                <Link href={`/seeds/${v.crop}/${v.slug}`}>
                  <Image src={cropSrc(v.pack!)} alt={`${v.name} ${crop.name.toLowerCase()} seed pack`} width={700} height={1000} sizes="(max-width: 760px) 60vw, 20vw" quality={90} />
                  <span className="shelf-name">
                    <b>{v.name}</b> {crop.name}
                  </span>
                  <span className="shelf-days">{v.maturity ? `${v.maturity} to maturity` : "Ask for maturity details"}</span>
                  <span className="shelf-size">{v.packaging}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Real testimonials go here once farmers have agreed to them. Until then the section invites them. */
export function FarmerVoices() {
  return (
    <section className="field-feature voices" aria-labelledby="voices-title">
      <Photo name="field-harvest" alt="A ripe wheat field running up to a line of hills, photographed by Tocek" sizes="100vw" />
      <div className="field-feature-content" data-reveal>
        <span className="eyebrow">Farmer voices</span>
        <h2 id="voices-title">
          How did your
          <br />
          <em>season go?</em>
        </h2>
        <p>Grown a Zadzamatura variety? Tell us the crop, the district and what you harvested. With your permission, we’ll share your story here.</p>
        <ButtonLink href="/contact?interest=Farmer%20story">Share your story</ButtonLink>
      </div>
    </section>
  );
}
