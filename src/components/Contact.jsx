import { useActionState } from 'react'
import { apiService } from '../services/apiService'
import { siteConfig } from '../config/site'
import { SectionHeading } from './About'
import styles from './Contact.module.css'

async function submitContact(prevState, formData) {
  const payload = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  }

  if (!payload.name || !payload.email || !payload.message) {
    return { status: 'error', message: 'All fields are required.' }
  }

  try {
    await apiService.sendContact(payload)
    return { status: 'success', message: 'Message sent! I\'ll get back to you soon.' }
  } catch {
    return { status: 'error', message: 'Something went wrong. Please try again.' }
  }
}

export default function Contact() {
  const [state, formAction, isPending] = useActionState(submitContact, null)

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeading label="Contact" />

        <div className={styles.grid}>
          <div className={styles.info}>
            <p>Have a project in mind or want to chat? Send me a message and I&apos;ll get back to you as soon as possible.</p>
            <a href={`mailto:${siteConfig.email}`} className={styles.emailLink}>
              {siteConfig.email}
            </a>
          </div>

          <form action={formAction} className={styles.form} noValidate>
            <div className={styles.field}>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Jane Smith" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="jane@example.com" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} placeholder="Tell me about your project…" required />
            </div>

            {state && (
              <p className={state.status === 'success' ? styles.success : styles.error}>
                {state.message}
              </p>
            )}

            <button type="submit" className={styles.submitBtn} disabled={isPending}>
              {isPending ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
