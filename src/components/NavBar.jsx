import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import CartWidget from './CartWidget'
import { useAuth } from '../context/AuthContext'
import { CATEGORIES } from '../utils/categories'

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const { user, authLoading, logout } = useAuth()
  const navigate = useNavigate()

  const close = () => setOpen(false)

  const handleLogout = async () => {
    close()
    await logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand" onClick={close}>
          RUTINA<span>GYM</span>
        </Link>

        <button
          className="navbar__toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__menu ${open ? 'is-open' : ''}`}>
          <ul className="navbar__links">
            <li>
              <NavLink to="/" end onClick={close}>
                Todo
              </NavLink>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <NavLink to={`/category/${cat.id}`} onClick={close}>
                  {cat.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar__session">
            {authLoading ? (
              <span className="navbar__user">Verificando sesión...</span>
            ) : user ? (
              <>
                <span className="navbar__user" title={user.email}>
                  {user.email}
                </span>
                <button className="btn btn--ghost btn--sm" onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn--ghost btn--sm" onClick={close}>
                  Ingresar
                </Link>
                <Link to="/register" className="btn btn--primary btn--sm" onClick={close}>
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </nav>

        <CartWidget />
      </div>
    </header>
  )
}
