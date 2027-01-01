import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Curve } from "./ribbon";

export function ArrowLink({
  href,
  children,
  light = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      className={`arrow-link ${light ? "light" : ""} ${className}`}
      href={href}
    >
      <span>{children}</span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
export function ButtonLink({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: ReactNode;
  outline?: boolean;
}) {
  return (
    <Link href={href} className={`button ${outline ? "outline" : ""}`}>
      <span>{children}</span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
export const label = (text: string) => (
  <span className="eyebrow">
    <span className="tiny-seed" aria-hidden="true" />
    {text}
  </span>
);
export function cropSrc(name: string) {
  return `/images/${name}.webp`;
}
/** Honest descriptions: client photographs are named, stock and generated ones are not. */
export function photoAlt(name: string, subject: string) {
  if (name.startsWith("pack-")) return `${subject} seed pack`;
  if (name.startsWith("variety-")) return `${subject}, from the Zadzamatura brochure`;
  if (name.startsWith("field-")) return `${subject}, photographed by Tocek`;
  if (name === "finger-millet-photo") return "Two hands holding harvested heads of finger millet";
  return `${subject}, illustrative crop photography`;
}
export function Photo({
  name,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 700px) 100vw, 60vw",
}: {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const generated = name === "crop-still-life";
  return (
    <div
      className={`photo ${generated ? "concept-photo" : ""} ${name.startsWith("pack-") ? "is-pack" : ""} ${className}`}
      data-reveal={priority ? undefined : "image"}
    >
      <Image
        src={cropSrc(name)}
        alt={alt}
        fill
        sizes={sizes}
        preload={priority}
        quality={90}
      />
      {generated && (
        <span className="illustration-credit">
          AI-generated · Illustrative crop imagery
        </span>
      )}
    </div>
  );
}
export function PageHero({
  kicker,
  title,
  italic,
  description,
  image = "field-gloria",
  portrait = false,
  children,
}: {
  children?: ReactNode;
  portrait?: boolean;
  kicker: string;
  title: string;
  italic?: string;
  description: string;
  image?: string;
}) {
  return (
    <section className={`page-hero ${portrait ? "is-portrait" : ""}`}>
      <Photo
        name={image}
        alt={
          photoAlt(image, "Crop field")
        }
        priority
      />
      <div className="page-hero-shade" />
      <div className="container page-hero-content">
        {label(kicker)}
        <h1>
          {title}
          {italic && (
            <>
              <br />
              <em>{italic}</em>
            </>
          )}
        </h1>
        {children}
        <p>{description}</p>
      </div>
      <Curve fill="var(--page)" />
    </section>
  );
}
export function PartnershipCTA() {
  return (
    <section className="partnership-cta">
      <Curve fill="var(--page)" at="top" mirror />
      <div className="container">
        <div>
          {label("The next chapter")}
          <h2>
            Good things grow
            <br />
            from <em>great partnerships.</em>
          </h2>
        </div>
        <div>
          <p>
            From your next growing season to your next market. Let’s explore
            what we can build together.
          </p>
          <ButtonLink href="/partnerships">Explore a partnership</ButtonLink>
        </div>
      </div>
    </section>
  );
}
export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((it, i) => (
        <span key={i}>
          <ArrowRight size={11} aria-hidden="true" />
          {it.href ? (
            <Link href={it.href}>{it.label}</Link>
          ) : (
            <span aria-current="page">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
