import React from 'react'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import styles from './KpiBar.module.css'
import { KPIS } from '../data/siteData'

export default function KpiBar() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <div className={styles.bar} ref={ref}>
      <div className={styles.grid}>
        {KPIS.map((k, i) => (
          <motion.div
            key={k.label}
            className={styles.item}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className={styles.num}>
              {k.num}<span className={styles.unit}>{k.unit}</span>
            </div>
            <div className={styles.label}>{k.label}</div>
            <div className={styles.sub}>{k.sub}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
