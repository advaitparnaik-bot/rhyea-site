import Nav from '../components/Nav'
import AppCard from '../components/AppCard'
import apps from '../apps'
import styles from './HomePage.module.css'

const visibleApps = apps.filter(a => a.status !== 'hidden')

export default function HomePage() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <div className="section-eyebrow">Apps for Modern India</div>
          <h1>Built for the way<br /><em>you</em> actually live.</h1>
          <p className={styles.heroDesc}>
            Rhyea builds thoughtful digital tools for Indian homes and families —
            rooted in everyday reality, designed to feel effortless.
          </p>
          <div className={styles.heroActions}>
            <a href="#apps" className="btn-primary">Explore our apps ↓</a>
            <a href="#about" className="btn-ghost">Our story →</a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroPattern}>
            <div className={styles.mandalaRing} />
            <div className={styles.mandalaRing} />
            <div className={styles.mandalaRing} />
            <div className={styles.mandalaRing} />
            <div className={styles.centerBadge}>R</div>
          </div>
        </div>
      </section>

      {/* APPS */}
      <section className={styles.appsSection} id="apps">
        <div className={styles.sectionHeader}>
          <div className="section-eyebrow">Our Apps</div>
          <h2>Tools that make<br />home life simpler.</h2>
        </div>
        <div className={styles.appsGrid}>
          {visibleApps.map(app => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
        <div className={styles.ornamentDivider}>✦ ✦ ✦</div>
      </section>

      {/* ABOUT */}
      <section className={styles.aboutSection} id="about">
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <div className="section-eyebrow" style={{ color: 'var(--saffron-light)' }}>About Rhyea</div>
            <h2>Software that<br />understands <em>India.</em></h2>
            <p>
              Rhyea was built from personal frustration — managing a household in India
              is uniquely complex. Multiple staff, dozens of vendors, stacks of invoices.
              We build apps that understand this reality, not generic tools retrofitted
              from elsewhere. More apps are on the way, each solving a real Indian-household problem.
            </p>
          </div>
          <div className={styles.aboutStats}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{visibleApps.length}+</div>
              <div className={styles.statLabel}>Apps in the family</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>PWA</div>
              <div className={styles.statLabel}>Install instantly</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>0</div>
              <div className={styles.statLabel}>Bloat. Just utility.</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>🇮🇳</div>
              <div className={styles.statLabel}>Made for India</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CONTACT */}
      <section className={styles.contactSection} id="contact">
        <div className={styles.contactInner}>
          <div className="section-eyebrow">Get in touch</div>
          <h2>Say <em>hello.</em></h2>
          <p>Have a question, a suggestion, or just want to know what we're building next? We'd love to hear from you.</p>
          <a href="mailto:hello@rhyea.com" className={styles.contactEmail}>
            hello@rhyea.com
          </a>
        </div>
      </section>

      <footer>
        <a href="/" className="footer-logo">rhyea</a>
        <div className="footer-copy">© {new Date().getFullYear()} Rhyea. All rights reserved.</div>
      </footer>
    </>
  )
}
