import { Link } from 'react-router-dom'

export default function Nav({ showBack = false }) {
  return (
    <nav>
      <Link to="/" className="nav-logo">rh<span>ye</span>a</Link>
      {showBack ? (
        <Link to="/" className="nav-back">← All Apps</Link>
      ) : (
        <ul>
          <li><a href="#apps">Apps</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="mailto:hello@rhyea.com">Contact</a></li>
        </ul>
      )}
    </nav>
  )
}
