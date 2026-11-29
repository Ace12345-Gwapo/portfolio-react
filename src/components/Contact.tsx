import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { motion } from 'motion/react'
import type { ContactLink } from '../data/portfolio'
import { portfolio } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'

const emptyValues = { name: '', email: '', message: '' }
type FormValues = typeof emptyValues

function ContactLinkItem({ link }: { link: ContactLink }) {
  return link.href ? <a href={link.href}>{link.label}</a> : <span>{link.label}</span>
}

function Contact() {
  const { contact } = portfolio
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID?.trim()
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateField =
    (field: keyof FormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }))
      setError('')
      setSuccess('')
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    if (String(formData.get('company') ?? '').trim()) {
      setSuccess(contact.form.formspreeSuccessMessage)
      return
    }

    const name = values.name.trim()
    const email = values.email.trim()
    const message = values.message.trim()

    if (!name || !email || !message) {
      setError(contact.form.requiredMessage)
      setSuccess('')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(contact.form.invalidEmailMessage)
      setSuccess('')
      return
    }

    setError('')

    if (!formspreeId) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
      setSuccess(contact.form.successMessage)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formspreeId)}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Formspree request failed')

      setSuccess(contact.form.formspreeSuccessMessage)
      setValues(emptyValues)
    } catch {
      setError(contact.form.formspreeErrorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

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

          <div className="contact-links">
            {contact.links.map((link) => (
              <ContactLinkItem key={link.label} link={link} />
            ))}
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
            <label htmlFor="contact-name">
              <span>{contact.form.nameLabel}</span>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={values.name}
                onChange={updateField('name')}
                autoComplete="name"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'contact-form-error' : undefined}
              />
            </label>
            <label htmlFor="contact-email">
              <span>{contact.form.emailLabel}</span>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={values.email}
                onChange={updateField('email')}
                autoComplete="email"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'contact-form-error' : undefined}
              />
            </label>
            <label htmlFor="contact-message">
              <span>{contact.form.messageLabel}</span>
              <textarea
                id="contact-message"
                name="message"
                value={values.message}
                onChange={updateField('message')}
                rows={4}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'contact-form-error' : undefined}
              />
            </label>

            <div className="honeypot" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input id="contact-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            {error && (
              <p id="contact-form-error" className="form-error" role="alert">
                {error}
              </p>
            )}
            {success && (
              <p id="contact-form-success" className="form-success" role="status" aria-live="polite">
                {success}
              </p>
            )}

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? contact.form.submittingLabel : contact.form.submitLabel}
            </button>
          </form>
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Contact
