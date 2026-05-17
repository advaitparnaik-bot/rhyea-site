import { useParams, Link, Navigate } from 'react-router-dom'
import Nav from '../components/Nav'
import apps from '../apps'
import styles from './AppPage.module.css'

export default function AppPage() {
  const { slug } = useParams()
  const app = apps.find(a => a.slug === slug)

  if (!app) return <Navigate to="/" replace />

  const isLive = app.status === 'live'

  return (
    <>
      <Nav showBack />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <div className={styles.appBadgeRow}>
              <div className={styles.appIconLg}>{app.icon}</div>
              <span className={`badge ${isLive ? 'badge-live' : 'badge-coming'}`}>
                {isLive ? 'Live' : 'Coming soon'}
              </span>
            </div>
            <h1>{app.name}</h1>
            <p className={styles.heroTagline}>{app.tagline}</p>

            {/* INSTALL BLOCK */}
            <div className={styles.installBlock}>
              <div className={styles.installTitle}>Install {app.name}</div>
              <div className={styles.installOptions}>
                {app.installOptions.map((opt, i) => (
                  <div key={i}>
                    {i > 0 && <div className={styles.installDivider} />}
                    <div className={styles.installRow}>
                      <div className={styles.installLabel}>
                        {opt.type === 'pwa' && '🌐'}
                        {opt.type === 'android' && '📱'}
                        {opt.type === 'ios' && '🍎'}
                        {' '}{opt.label}
                      </div>
                      {opt.status === 'live' ? (
                        <a href={opt.url} className={styles.btnInstall} target="_blank" rel="noreferrer">
                          Open {opt.label} →
                        </a>
                      ) : (
                        <span className={styles.btnInstallDisabled}>Coming soon</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PHONE MOCKUP */}
          <div className={styles.heroVisual}>
            <div className={styles.deviceFrame}>
              <div className={styles.deviceNotch} />
              <div className={styles.deviceScreen}>
                <div className={styles.screenHeader}>
                  <div className={styles.screenGreeting}>Welcome 👋</div>
                  <div className={styles.screenTitle}>{app.name}</div>
                </div>
                <div className={styles.screenBody}>
                  {app.features.slice(0, 3).map((f, i) => (
                    <div key={i} className={styles.screenCard}>
                      <div className={styles.screenCardIcon}>{f.icon}</div>
                      <div>
                        <div className={styles.screenCardName}>{f.name}</div>
                        <div className={styles.screenCardSub}>{f.description.split('.')[0]}.</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className={styles.descSection}>
        <div className={styles.inner}>
          <div className="section-eyebrow">About {app.name}</div>
          <div className={styles.descText}>
            {app.description.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.featuresSection}>
        <div className={styles.inner}>
          <div className="section-eyebrow">Features</div>
          <h2>Everything {app.name} does.</h2>
          <div className={styles.featuresGrid}>
            {app.features.map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <div className={styles.featureName}>{f.name}</div>
                <div className={styles.featureDesc}>{f.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      {app.howItWorks && app.howItWorks.length > 1 && (
        <section className={styles.howSection}>
          <div className={styles.inner}>
            <div className="section-eyebrow">How it works</div>
            <h2>Up and running in minutes.</h2>
            <div className={styles.stepsRow}>
              {app.howItWorks.map((s) => (
                <div key={s.step} className={styles.step}>
                  <div className={styles.stepNum}>{s.step}</div>
                  <div className={styles.stepTitle}>{s.title}</div>
                  <div className={styles.stepDesc}>{s.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2>Try <em>{app.name}</em> {isLive ? 'today.' : 'soon.'}</h2>
          {isLive ? (
            <>
              <p>Free to get started. No credit card, no app store — open it in your browser and add it to your home screen.</p>
              <div className={styles.ctaButtons}>
                <a href={app.appUrl} className="btn-primary" target="_blank" rel="noreferrer">
                  Open {app.name} →
                </a>
                <Link to="/" className={styles.btnOutline}>← All Apps</Link>
              </div>
            </>
          ) : (
            <>
              <p>{app.name} is coming soon. Drop us a note to be among the first to try it.</p>
              <div className={styles.ctaButtons}>
                <a href={`mailto:hello@rhyea.com?subject=${app.name} early access`} className="btn-primary">
                  Get notified →
                </a>
                <Link to="/" className={styles.btnOutline}>← All Apps</Link>
              </div>
            </>
          )}
        </div>
      </section>

      <footer>
        <Link to="/" className="footer-logo">rhyea</Link>
        <div className="footer-copy">© {new Date().getFullYear()} Rhyea. All rights reserved.</div>
      </footer>
    </>
  )
}
