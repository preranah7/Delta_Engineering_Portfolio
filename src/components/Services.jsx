import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import styles from './Services.module.css'
import { SERVICES } from '../data/siteData'

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section" id="services" ref={ref}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">// 02 — Services</div>
          <h2 className="section-title">
            What We <span className="dim">Specialise In</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.num}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ borderColor: 'var(--accent)', y: -2 }}
            >
              <div className={styles.bottomLine} />
              <div className={styles.icon}>{s.icon}</div>
              <div className={styles.num}>{s.num}</div>
              <div className={styles.title}>{s.title}</div>
              <p className={styles.desc}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
