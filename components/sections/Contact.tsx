import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="contact section-anchor">
      <div className="section-shell contact-shell">
        <Reveal>
          <p className="eyebrow">05 / Let’s work together</p>
          <h2>Have an idea?<br />Let’s make it happen.</h2>
        </Reveal>
        <Reveal className="contact-action" delay={100}>
          <p>
            Tell me about your brand, your campaign or the problem you want to
            solve. I’ll help you find the clearest way forward.
          </p>
          <a className="contact-email" href="mailto:jahiduljm35@gmail.com">
            jahiduljm35@gmail.com <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-details">
            <a href="tel:+8801789665115">+880 1789 665115</a>
            <span>Bangladesh · Available worldwide</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
