import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import styles from './About.module.css'
import { MILESTONES } from '../data/siteData'

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className={`section ${styles.about}`} id="about" ref={ref}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">// 01 — About</div>
          <h2 className="section-title">
            Two Decades of <span className="dim">Heavy Engineering</span>
          </h2>
          <div className="section-line" />
        </div>

        <div className={styles.grid}>
          <motion.div
            className={styles.text}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p>
              Delta Engineering is a <strong>Pune-based engineering services firm</strong> with
              over 20 years of specialised expertise in the reconditioning, erection, and
              commissioning of forging presses, power presses, hydraulic presses and heavy
              industrial machinery.
            </p>
            <p>
              The company has built a strong reputation across India's leading forging and
              manufacturing sectors — trusted by major names like{' '}
              <strong>Bharat Forge, Mahindra Forgings, SMI Amtek, Sansera Engineering</strong>,
              and over 21 companies spanning Pan India.
            </p>
            <p>
              From single-press reconditioning to complete{' '}
              <strong>turnkey press line commissioning with full automation</strong> — including
              induction heaters, robots, conveyors, shot blasting, MPI, and hardness testing —
              Delta Engineering handles projects of all scales with the same commitment: quality
              workmanship, on-time delivery, and competitive pricing.
            </p>
            <div className={styles.callout}>
              <strong>Our Goal:</strong> Commitment to Total Quality work and Customer
              satisfaction — through excellence in Quality, Innovation and Delivery, consistently.
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className={styles.leaderCard}>
              <div className={styles.cornerAccent} />
              <div className={styles.leaderName}>Basavaraj Hippargi</div>
              <div className={styles.leaderTitle}>Founder & Proprietor</div>
              <p className={styles.leaderDesc}>
                Mechanical Engineering background with deep expertise in heavy forging
                machinery, press mechanics, and industrial automation. Former core engineer at
                Bharat Forge Ltd. for 12 years — building first-hand mastery of large-capacity
                press operations.
              </p>
              <div className={styles.milestones}>
                {MILESTONES.map((m, i) => (
                  <motion.div
                    key={m.year}
                    className={styles.milestone}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  >
                    <div className={styles.milestoneYear}>{m.year}</div>
                    <div className={styles.milestoneText}>{m.text}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
