import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Photo,
  ArrowLink,
  ButtonLink,
  label,
  PartnershipCTA,
  photoAlt,
} from "@/components/ui";
import { ScrollCue, SeedAtlas, PresenceMap } from "@/components/experience";
import { resourceItems } from "@/lib/content";
import { SeedStory } from "@/components/seed-story";
import { LivingField } from "@/components/living-field";
import { SeasonPlanner, VarietyRibbon } from "@/components/season-planner";
export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <LivingField />
        <div className="hero-topline">
          <span>ROOTED IN ZIMBABWE</span>
          <span>AGRICULTURE / INNOVATION / PARTNERSHIPS</span>
        </div>
        <div className="container hero-content">
          <div className="hero-kicker">
            <span /> ZADZAMATURA · BY TOCEK INVESTMENTS
          </div>
          <h1>
            <span>A seed company</span>
            <span>
              built around <em>farmers.</em>
            </span>
          </h1>
          <div className="hero-bottom">
            <div>
              <p>
                Growing possibilities. Beyond borders.
                <br />
                From the first seed to the next harvest.
              </p>
              <div className="hero-actions">
                <ButtonLink href="/seeds">Explore our seeds</ButtonLink>
                <ArrowLink href="/about" light>
                  Discover Zadzamatura
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
        <div className="container hero-foot">
          <ScrollCue />
        </div>
      </section>
      <section className="introduction container" id="introduction">
        <div className="intro-heading" data-reveal>
          {label("Where it begins")}
          <h2>
            Small beginnings.
            <br />
            <em>Extraordinary potential.</em>
          </h2>
        </div>
        <div className="intro-copy" data-reveal>
          <p className="lead">
            Every growing season begins with a decision. We believe the right
            seed is a powerful place to start.
          </p>
          <p>
            Tocek Investments brings together seed production, processing and
            distribution with a focus on productive agriculture. Rooted in
            Zimbabwe, our business connects growers, agricultural enterprises
            and partners through our agricultural brand, Zadzamatura.
          </p>
          <ArrowLink href="/about">Get to know Zadzamatura</ArrowLink>
        </div>
      </section>
      <VarietyRibbon />
      <SeedStory />
      <SeedAtlas />
      <SeasonPlanner />
      <section className="production-section">
        <div className="production-visual">
          <Photo
            name="field-sorghum"
            alt="Macia sorghum field, photographed by Tocek"
          />
          <div className="photo-note">
            THE CARE BEHIND THE CROP
            <br />
            <span>From production to possibility.</span>
          </div>
        </div>
        <div className="production-copy" data-reveal>
          {label("The work behind the seed")}
          <h2>
            More than a product.
            <br />
            <em>A considered process.</em>
          </h2>
          <p>
            Good agriculture depends on what happens before the growing season.
            Our work spans contracted seed production, processing, packing and
            distribution.
          </p>
          <div className="process-lines">
            <Link href="/solutions/seed-production">
              <span>01</span>
              <h3>Seed production</h3>
              <ArrowUpRight size={18} />
            </Link>
            <Link href="/solutions/seed-production">
              <span>02</span>
              <h3>Processing & packing</h3>
              <ArrowUpRight size={18} />
            </Link>
            <Link href="/research/quality">
              <span>03</span>
              <h3>A focus on quality</h3>
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <ArrowLink href="/solutions" light>
            Explore our capabilities
          </ArrowLink>
        </div>
      </section>
      <section className="research-section container">
        <div className="research-title" data-reveal>
          {label("Research & innovation")}
          <h2>
            Looking closer.
            <br />
            <em>Thinking further.</em>
          </h2>
          <p>
            Progress begins with curiosity. Field evaluation helps connect crop
            development with the realities of agriculture.
          </p>
          <ArrowLink href="/research">Inside our research approach</ArrowLink>
        </div>
        <div className="research-photo" data-reveal>
          <Photo
            name="field-soya"
            alt="A farmer inspecting a soya bean field, supplied by Tocek"
          />
          <div className="research-caption">
            <span>THE FIELD IS OUR STARTING POINT</span>
            <span>Observation. Evaluation. Understanding.</span>
          </div>
        </div>
      </section>
      <section className="global-section">
        <div className="container">
          <div className="global-heading" data-reveal>
            <div>
              {label("An international outlook")}
              <h2>
                Local roots.
                <br />
                <em>A wider horizon.</em>
              </h2>
            </div>
            <div>
              <p>
                Our roots are in Zimbabwe. Our ambition reaches further, through
                productive relationships and conversations across borders.
              </p>
              <ArrowLink href="/global-presence" light>
                Discover our outlook
              </ArrowLink>
            </div>
          </div>
          <PresenceMap />
        </div>
      </section>
      <section className="field-feature">
        <Photo
          name="field-harvest"
          alt="A mature crop field photographed by Tocek"
        />
        <div className="field-feature-content" data-reveal>
          <span className="eyebrow">THE REASON WE GROW</span>
          <h2>
            Because every field
            <br />
            holds <em>a possibility.</em>
          </h2>
          <p>
            For farmers. For communities.
            <br />
            For the seasons still to come.
          </p>
        </div>
        <span className="image-caption">
          FROM THE FIELD · TOCEK PHOTOGRAPHY
        </span>
      </section>
      <section className="audiences container">
        <div className="audience-visual">
          <Photo
            name="crop-still-life"
            alt="AI-generated illustrative crop still life of beans, soyabeans, cowpeas and sorghum"
          />
          <div className="audience-visual-copy" data-reveal>
            {label("Grow with Zadzamatura")}
            <h2>
              Your field.
              <br />
              Your business.
              <br />
              <em>Our next conversation.</em>
            </h2>
          </div>
        </div>
        <div className="audience-links" data-reveal>
          {[
            {
              n: "01",
              title: "For farmers",
              desc: "Explore crops, request product information and prepare for a conversation about your next season.",
              href: "/resources",
            },
            {
              n: "02",
              title: "For distributors",
              desc: "Discuss your market, supply requirements and interest in working with Tocek.",
              href: "/distribution",
            },
            {
              n: "03",
              title: "For partners",
              desc: "Start a discussion around production, technical collaboration or international business.",
              href: "/partnerships",
            },
          ].map((a) => (
            <Link href={a.href} key={a.n}>
              <span>{a.n}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
              <ArrowUpRight size={22} />
            </Link>
          ))}
        </div>
      </section>
      <section className="home-resources">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              {label("Knowledge for the conversation")}
              <h2>
                A more informed
                <br />
                <em>starting point.</em>
              </h2>
            </div>
            <ArrowLink href="/resources">Visit the resource centre</ArrowLink>
          </div>
          <div className="editorial-grid">
            {resourceItems.slice(0, 2).map((r, i) => (
              <Link
                href={`/resources/${r.slug}`}
                key={r.slug}
                className={`editorial-feature feature-${i}`}
                data-reveal
              >
                <Photo name={r.image} alt={photoAlt(r.image, r.title)} />
                <div>
                  <span className="eyebrow">{r.category} / ENQUIRY GUIDE</span>
                  <h3>{r.title}</h3>
                  <ArrowUpRight size={24} />
                </div>
              </Link>
            ))}
          </div>
          <div className="news-note">
            <div>
              <span className="eyebrow">FROM ZADZAMATURA</span>
              <h3>Company news & updates</h3>
              <p>Follow the next chapter of our agricultural business.</p>
            </div>
            <ArrowLink href="/insights">Visit our newsroom</ArrowLink>
          </div>
        </div>
      </section>
      <PartnershipCTA />
    </>
  );
}
