import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import styles from './Clients.module.css'
import { CLIENTS } from '../data/siteData'

export default function Clients() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section className="section" id="clients" ref={ref}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">// 04 — Client Portfolio</div>
          <h2 className="section-title">
            Serving India's Leading <span className="dim">Forging Industry</span>
          </h2>
          <div className="section-line" />
        </div>
      </div>

      <div className={styles.gridWrap}>
        <div className={styles.grid}>
          {CLIENTS.map((c, i) => (
            <motion.div
              key={c.num}
              className={styles.item}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              whileHover={{ backgroundColor: '#1c1f27' }}
            >
              <div className={styles.num}>{c.num}</div>
              <div className={styles.name}>{c.name}</div>
              <div className={styles.loc}>{c.loc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
