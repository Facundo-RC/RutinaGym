import { Link } from 'react-router-dom'

export default function Message({ title, text, type = 'info', linkTo, linkText, children }) {
  return (
    <section className={`message message--${type}`}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {children}
      {linkTo && (
        <Link to={linkTo} className="btn btn--primary">
          {linkText}
        </Link>
      )}
    </section>
  )
}
