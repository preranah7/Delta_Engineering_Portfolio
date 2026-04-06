import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import styles from './Projects.module.css'
import { PROJECTS } from '../data/siteData'

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const [expanded, setExpanded] = useState(null)

  return (
    <section className={`section ${styles.projects}`} id="projects" ref={ref}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">// 03 — Track Record</div>
          <h2 className="section-title">
            Major <span className="dim">Accomplishments</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className={styles.table}>
          {/* Header */}
          <div className={styles.thead}>
            <span>Client</span>
            <span>Location</span>
            <span>Scope of Work</span>
            <span>Year</span>
          </div>

          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.client}
              className={`${styles.row} ${expanded === i ? styles.rowExpanded : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div className={styles.colClient}>{p.client}</div>
              <div className={styles.colLoc}>{p.location}</div>
              <div className={styles.colScope}>
                <span className={styles.scopeText}>{p.scope}</span>
                {p.tags.length > 0 && (
                  <div className={styles.tags}>
                    {p.tags.map(t => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className={styles.colYear}>{p.year}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
