import { socialLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <a className="wordmark wordmark--footer" href="#home">
          JahidulSpark<span aria-hidden="true">✦</span>
        </a>
        <p>Creative design and digital marketing from Bangladesh to the world.</p>
        <div className="footer-links">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Md. Jahidul Islam</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
