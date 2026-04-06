import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import emailjs from '@emailjs/browser'
import styles from './Contact.module.css'
import { COMPANY } from '../data/siteData'

// ─── EmailJS Configuration ───────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Create a Service (Gmail recommended) → copy Service ID
// 3. Create a Template → copy Template ID
//    Template variables used: {{from_name}}, {{from_company}},
//    {{from_phone}}, {{from_email}}, {{service_type}}, {{message}}
// 4. Get your Public Key from Account → API Keys
// 5. Replace the three placeholder strings below:
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'user_XXXXXXXXXX'
// ─────────────────────────────────────────────────────────────────────────────

const SERVICES_LIST = [
  'Press Reconditioning',
  'Erection & Commissioning',
  'Turnkey Automation Line',
  'Material Handling / AMC',
  'Electrical Control Panels',
  'Heavy Equipment Handling',
  'Fabrication & Spares',
  'Other',
]

const CONTACT_ITEMS = [
  {
    icon: '📍',
    label: 'Office Address',
    value: COMPANY.address,
  },
  {
    icon: '📞',
    label: 'Mobile / WhatsApp',
    value: COMPANY.phone,
    href: `tel:${COMPANY.phone.replace(/\s/g, '')}`,
  },
  {
    icon: '✉',
    label: 'Email',
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
  {
    icon: '🏢',
    label: 'GSTIN',
    value: COMPANY.gstin,
  },
]

export default function Contact() {
  const formRef = useRef()
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const [form, setForm] = useState({
    from_name: '',
    from_company: '',
    from_phone: '',
    from_email: '',
    service_type: '',
    message: '',
  })

  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.from_name || !form.from_email || !form.message) {
      setErrorMsg('Please fill in Name, Email and Project Details.')
      return
    }
    setStatus('sending')
    setErrorMsg('')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ from_name: '', from_company: '', from_phone: '', from_email: '', service_type: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setErrorMsg('Failed to send. Please email us directly at ' + COMPANY.email)
    }
  }

  return (
    <section className={`section ${styles.contact}`} id="contact" ref={ref}>
      <div className={styles.topLine} />
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">// 07 — Contact</div>
          <h2 className="section-title">
            Get In <span className="dim">Touch</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className={styles.grid}>
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className={styles.infoList}>
              {CONTACT_ITEMS.map((item) => (
                <div key={item.label} className={styles.infoItem}>
                  <div className={styles.infoIcon}>{item.icon}</div>
                  <div>
                    <label className={styles.infoLabel}>{item.label}</label>
                    {item.href ? (
                      <a href={item.href} className={styles.infoValue}>{item.value}</a>
                    ) : (
                      <span className={styles.infoValue}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.infoNote}>
              <div className={styles.infoNoteTitle}>Service Enquiries</div>
              <p>
                For press reconditioning, erection & commissioning, AMC, or spare parts
                enquiries — reach out directly. We serve clients across India and are available
                for on-site assessment and project scoping.
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className={styles.formLabel}>Send an Enquiry</div>

            {status === 'success' ? (
              <motion.div
                className={styles.successBox}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className={styles.successIcon}>✔</div>
                <div className={styles.successTitle}>Enquiry Sent!</div>
                <p className={styles.successText}>
                  Thank you. Delta Engineering will get back to you shortly.
                </p>
                <button
                  className="btn-secondary"
                  onClick={() => setStatus('idle')}
                  style={{ marginTop: 20 }}
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Your Name <span className={styles.req}>*</span></label>
                    <input
                      type="text"
                      name="from_name"
                      value={form.from_name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Company</label>
                    <input
                      type="text"
                      name="from_company"
                      value={form.from_company}
                      onChange={handleChange}
                      placeholder="Company Name"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="from_phone"
                      value={form.from_phone}
                      onChange={handleChange}
                      placeholder="+91 ..."
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Email <span className={styles.req}>*</span></label>
                    <input
                      type="email"
                      name="from_email"
                      value={form.from_email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>Service Required</label>
                  <select
                    name="service_type"
                    value={form.service_type}
                    onChange={handleChange}
                  >
                    <option value="">Select Service...</option>
                    {SERVICES_LIST.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Project Details <span className={styles.req}>*</span></label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your requirement — press type, tonnage, location, scope of work..."
                    rows={5}
                    required
                  />
                </div>

                {errorMsg && (
                  <div className={styles.errorBox}>{errorMsg}</div>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Send Enquiry →'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
