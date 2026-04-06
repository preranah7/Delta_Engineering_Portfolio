import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import styles from './WhyUs.module.css'
import { WHY_US, COMPLIANCE } from '../data/siteData'

export default function WhyUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: ref2, inView: inView2 } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <>
      {/* WHY US */}
      <section className={`section ${styles.whySection}`} id="why" ref={ref}>
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">// 05 — Why Delta</div>
            <h2 className="section-title">
              Why Clients <span className="dim">Trust Us</span>
            </h2>
            <div className="section-line" />
          </div>

          <div className={styles.whyGrid}>
            {WHY_US.map((w, i) => (
              <motion.div
                key={w.num}
                className={styles.whyCard}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ borderColor: 'var(--accent)' }}
              >
                <div className={styles.whyNum}>{w.num}</div>
                <div>
                  <div className={styles.whyTitle}>{w.title}</div>
                  <p className={styles.whyDesc}>{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="section" id="compliance" ref={ref2}>
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">// 06 — Compliance</div>
            <h2 className="section-title">
              Quality Standards <span className="dim">& Registration</span>
            </h2>
            <div className="section-line" />
          </div>

          <div className={styles.complianceLayout}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <p className={styles.complianceIntro}>
                All reconditioning is completed to original manufacturer specifications. Full PB
                bushing, liner & seal replacement on every overhaul — handed over only after
                meeting OEM tolerances. Cold trial → hot trial mandatory before any handover.
              </p>
              <div className={styles.checkList}>
                {[
                  'OEM Specification Restoration — handed over only after meeting OEM tolerances',
                  'Cold & Hot Trial Protocol — no handover without successful load trials & client sign-off',
                  'Downtime Reduction — measurable reduction in unplanned stoppages after servicing',
                  'Workmen Coverage — ESI, PF Acts & Workmen Compensation (United Insurance Co. Ltd.)',
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className={styles.checkItem}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView2 ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                  >
                    <span className={styles.checkMark}>✔</span>
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className={styles.registrationGrid}
              initial={{ opacity: 0, x: 20 }}
              animate={inView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              {COMPLIANCE.map((c, i) => (
                <div key={c.label} className={styles.regItem}>
                  <div className={styles.regLabel}>{c.label}</div>
                  <div className={styles.regValue}>{c.value}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
