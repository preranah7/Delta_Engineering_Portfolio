import React from 'react'
import styles from './Footer.module.css'
import { COMPANY } from '../data/siteData'

const scrollTo = (href) => {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <img src="/favicon.png" alt="Delta Engineering Logo" width="40" />
          <div>
            <div className={styles.logoName}>{COMPANY.name}</div>
            <div className={styles.logoSub}>Pune · Est. {COMPANY.founded}</div>
          </div>
        </div>

        <nav className={styles.nav}>
          {['#about','#services','#projects','#clients','#compliance','#contact'].map(href => (
            <a key={href} onClick={e => { e.preventDefault(); scrollTo(href) }} href={href}>
              {href.replace('#','')}
            </a>
          ))}
        </nav>

        <div className={styles.right}>
          <div className={styles.copy}>© {new Date().getFullYear()} Delta Engineering</div>
          <div className={styles.gstin}>GSTIN: {COMPANY.gstin}</div>
        </div>
      </div>
    </footer>
  )
}
