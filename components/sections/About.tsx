import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/data/site";

export function About() {
  return (
    <section id="about" className="about section-anchor">
      <div className="section-shell">
        <Reveal>
          <div className="section-heading section-heading--split">
            <p className="eyebrow">01 / About me</p>
            <h2>Creative thinking with a business purpose.</h2>
          </div>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-statement">
            <p>
              I’m a certified freelance graphic designer and social media marketer
              helping businesses build a stronger visual identity and a smarter
              digital presence.
            </p>
          </Reveal>
          <Reveal className="about-detail" delay={100}>
            <p>
              From the first creative idea to campaign launch and optimization, I
              bring design and marketing together so every piece of work has a clear
              job to do. My approach is collaborative, practical and focused on
              long-term client relationships.
            </p>
            <a className="text-link" href="https://www.fiverr.com/jahidulislam917" target="_blank" rel="noreferrer">
              Visit my Fiverr profile <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>
        <Reveal className="stats-grid" delay={140}>
          {stats.map((stat) => (
            <article key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
