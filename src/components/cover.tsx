import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Curve } from "./ribbon";
import { ArrowLink, ButtonLink, cropSrc } from "./ui";

/** The cover: one sharp client photograph, with the client's own packs standing in front of it. */
export function Cover() {
  return (
    <section className="home-hero">
      <div className="photo cover-photo">
        <Image
          src={cropSrc("field-gloria")}
          alt="A field of Gloria sugar beans beneath a wooded hill, photographed by Tocek"
          fill
          sizes="(max-width: 760px) 130vw, 100vw"
          preload
          quality={90}
        />
      </div>
      <div className="hero-shade" />
      <div className="container hero-content">
        <h1>
          <span>Zadzamatura</span>
          <span>
            The winning seed <em>and chemicals.</em>
          </span>
        </h1>
        <div className="hero-bottom">
          <div>
            <p>A seed company built around farmers, from the first seed to the next harvest.</p>
            <div className="hero-actions">
              <ButtonLink href="/seeds">Explore our seeds</ButtonLink>
              <ArrowLink href="#why" light>
                Why choose us
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
      <div className="cover-packs" aria-hidden="true">
        {["pack-cbc2", "pack-macia", "pack-peredovik-5kg"].map((name) => (
          <Image key={name} src={cropSrc(name)} alt="" width={700} height={1000} sizes="(max-width: 760px) 34vw, 22vw" quality={90} preload />
        ))}
      </div>
      <a href="#introduction" className="scroll-cue cover-cue">
        <span>Discover what grows ahead</span>
        <ArrowDown size={16} />
      </a>
      <Curve fill="var(--page)" />
    </section>
  );
}
