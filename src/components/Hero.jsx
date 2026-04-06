import React from 'react'
import { motion } from 'framer-motion'
import styles from './Hero.module.css'
import { STATS } from '../data/siteData'

const scrollTo = (href) => {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg} />
      <div className={styles.grid} />
      <div className={styles.diagonal} />

      <div className={`${styles.content} container`}>
        <div className={styles.left}>
          <motion.div
            className={styles.eyebrow}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Engineering Excellence Since 2004
          </motion.div>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Delta<span>Engineering</span>
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Pune, India
          </motion.p>

          <motion.p
            className={styles.desc}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Specialists in reconditioning, erection & commissioning of forging presses,
            power presses, hydraulic presses and heavy industrial machinery — trusted by
            India's leading forging companies for over two decades.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button className="btn-primary" onClick={() => scrollTo('#services')}>
              Our Services
            </button>
            <button className="btn-secondary" onClick={() => scrollTo('#contact')}>
              <span>Get in Touch</span>
              <span>→</span>
            </button>
          </motion.div>
        </div>

        <motion.div
          className={styles.statsGrid}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className={styles.statCard}
              whileHover={{ borderColor: 'var(--accent)', x: 2 }}
              transition={{ duration: 0.15 }}
            >
              <div className={styles.statNum}>
                {s.num}<span className={styles.unit}>{s.unit}</span>
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
