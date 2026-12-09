import { ArrowUp } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SocialGlyph from './SocialGlyph'

function Footer() {
  const { footer } = portfolio

  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="footer-logo" href="#home">
              <span className="logo-mark">AFD</span>
              <span>{footer.brand}</span>
            </a>
            <p>{footer.builtWith}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {footer.navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="footer-back-top" href="#home">
            <ArrowUp size={16} aria-hidden="true" />
            {footer.backToTopLabel}
          </a>
        </div>

        <div className="footer-bottom">
          <p>{footer.text}</p>
          <ul className="footer-socials" aria-label="Social profiles">
            {footer.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                >
                  <SocialGlyph name={social.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
