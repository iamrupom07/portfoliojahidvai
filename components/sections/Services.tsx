import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/site";

export function Services() {
  return (
    <section id="services" className="services section-anchor">
      <div className="section-shell">
        <Reveal>
          <div className="section-heading section-heading--split">
            <p className="eyebrow">03 / What I offer</p>
            <h2>Creative and marketing support built around your goals.</h2>
          </div>
        </Reveal>

        <div className="service-list">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 60}>
              <article className="service-card">
                <span className="service-number">{service.number}</span>
                <div className="service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="tag-row">
                    {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
                <div className="service-thumb">
                  <Image src={service.image} alt="" fill unoptimized sizes="180px" />
                </div>
                <a href={service.href} target="_blank" rel="noreferrer" aria-label={`View ${service.title} service`}>
                  ↗
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
