import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Photo,
  ArrowLink,
  label,
  PartnershipCTA,
  photoAlt,
} from "@/components/ui";
import { Cover } from "@/components/cover";
import { FarmerVoices, TopSellers, WhyUs } from "@/components/home-sections";
import { CropWheel } from "@/components/crop-wheel";
import { Curve, VarietyRibbon } from "@/components/ribbon";
import { RegionalTeam } from "@/components/field-guide";
import { resourceItems } from "@/lib/content";
import { SeedStory } from "@/components/seed-story";
import { SeasonPlanner } from "@/components/season-planner";
export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <Cover />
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
      <WhyUs />
      <TopSellers />
      <VarietyRibbon />
      <SeedStory />
      <CropWheel />
      <SeasonPlanner />
      <section className="production-section">
        <Curve fill="var(--page)" at="top" />
        <div className="production-visual">
          <Photo
            name="field-okashana"
            alt="Harvested Okashana pearl millet drying in a timber store, photographed by Tocek"
          />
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
        <Curve fill="var(--page)" mirror />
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
      <RegionalTeam />
      <FarmerVoices />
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
