import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'
import SocialGlyph from './SocialGlyph'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z"
        fill="currentColor"
      />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

function Contact() {
  const { contact } = portfolio

  return (
    <FadeInSection id="contact">
      <div className="wrap contact-grid">
        <motion.div className="tile status-tile" variants={revealItem}>
          <div>
            <span className="status-dot" />
            {contact.availability}
          </div>
          <h2>{contact.statusHeading}</h2>
          <p className="lede">{contact.statusText}</p>
        </motion.div>

        <motion.div className="tile contact-tile" variants={revealItem}>
          <h2>{contact.heading}</h2>
          <p className="lede lede-flush">{contact.text}</p>

          <a
            className="btn btn-primary contact-facebook"
            href={contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message me on Facebook (opens in a new tab)"
          >
            <FacebookIcon />
            {contact.facebookLabel}
          </a>

          <p className="contact-location">
            <PinIcon />
            {contact.location}
          </p>

          <ul className="contact-socials" aria-label="Other profiles">
            {contact.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile (opens in a new tab)`}
                >
                  <SocialGlyph name={social.icon} size={19} />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Contact
