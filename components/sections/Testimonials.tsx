import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section id="feedback" className="feedback section-anchor">
      <div className="feedback-mark" aria-hidden="true">“</div>
      <div className="feedback-shell">
        <Reveal>
          <p className="eyebrow eyebrow--light">04 / Client feedback</p>
          <blockquote>
            “Thank you, Jahid, for your designs. My business has grown with you as
            part of the team.”
          </blockquote>
          <div className="client-line">
            <span>★★★★★</span>
            <p><strong>California Sign Service</strong>California, USA</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
