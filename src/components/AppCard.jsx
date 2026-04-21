import { Link } from 'react-router-dom'
import styles from './AppCard.module.css'

export default function AppCard({ app }) {
  const isLive = app.status === 'live'

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={`${styles.icon} ${styles[app.slug]}`}>{app.icon}</div>
        <div className={styles.meta}>
          <div className={styles.name}>{app.name}</div>
          <div className={styles.tagline}>{app.tagline}</div>
        </div>
        <span className={`badge ${isLive ? 'badge-live' : 'badge-coming'}`}>
          {isLive ? 'Live' : 'Coming soon'}
        </span>
      </div>

      <div className={styles.body}>
        <p className={styles.description}>{app.shortDescription}</p>
        <div className={styles.features}>
          {app.features.slice(0, 4).map((f, i) => (
            <div key={i} className={styles.featurePill}>
              <span className={styles.dot} />
              {f.name}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        {isLive ? (
          <>
            <a href={app.appUrl} className="btn-primary" target="_blank" rel="noreferrer">
              Open {app.name} →
            </a>
            <Link to={`/apps/${app.slug}`} className="btn-ghost">
              Learn more →
            </Link>
          </>
        ) : (
          <>
            <span className={styles.comingSoonBtn}>Coming soon</span>
            <Link to={`/apps/${app.slug}`} className="btn-ghost">
              Learn more →
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
