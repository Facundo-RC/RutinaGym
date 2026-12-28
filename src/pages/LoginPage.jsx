import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Loader from '../components/Loader'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { user, authLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/'

  if (authLoading) return <Loader text="Verificando sesión..." />
  if (user) return <Navigate to={from} replace />

  return (
    <section className="auth-card">
      <h1>Iniciar sesión</h1>
      <p className="muted">Ingresá con tu email para continuar con tu compra.</p>
      <AuthForm mode="login" onSuccess={() => navigate(from, { replace: true })} />
      <p className="auth-card__switch">
        ¿No tenés cuenta?{' '}
        <Link to="/register" state={{ from }}>
          Registrate
        </Link>
      </p>
    </section>
  )
}
