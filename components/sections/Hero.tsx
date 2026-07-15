import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section id="home" className="hero section-anchor">
      <div className="hero-outline" aria-hidden="true">
        JAHIDUL
      </div>
      <div className="hero-shape hero-shape--teal" aria-hidden="true" />
      <div className="hero-shape hero-shape--orange" aria-hidden="true" />

      <div className="hero-shell">
        <div className="hero-copy">
          <Reveal>
            <p className="availability"><span /> Available for freelance projects</p>
          </Reveal>
          <Reveal delay={90}>
            <h1>
              Hi, I’m
              <strong>Md. Jahidul Islam.</strong>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="hero-role">Creative Graphic Designer & Marketing Specialist</p>
            <p className="hero-intro">
              I create bold visuals and build digital campaigns that help businesses
              stand out, connect and grow.
            </p>
          </Reveal>
          <Reveal delay={230}>
            <div className="hero-actions">
              <a className="button button--primary" href="#portfolio">
                View my work <span aria-hidden="true">↗</span>
              </a>
              <a className="button button--outline" href="#contact">Hire me</a>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="proof-row" aria-label="Professional highlights">
              <span>● Fiverr Level 1 Seller</span>
              <span>5+ Years Experience</span>
              <span>45+ Projects</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={120}>
          <div className="portrait-halo" aria-hidden="true" />
          <Image
            className="hero-portrait"
            src="/images/jahidul-profile.png"
            alt="Md. Jahidul Islam, graphic designer and marketing specialist"
            width={800}
            height={1200}
            priority
            unoptimized
            sizes="(max-width: 900px) 82vw, 46vw"
          />
          <span className="skill-tag skill-tag--one">Graphic Design</span>
          <span className="skill-tag skill-tag--two">Meta Ads</span>
          <span className="skill-tag skill-tag--three">Social Growth</span>
        </Reveal>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll to explore</span><i />
      </div>
    </section>
  );
}
