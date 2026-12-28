import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Loader from '../components/Loader'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { user, authLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/'

  if (authLoading) return <Loader text="Verificando sesión..." />
  if (user) return <Navigate to={from} replace />

  return (
    <section className="auth-card">
      <h1>Crear cuenta</h1>
      <p className="muted">Registrate con tu email y una contraseña de al menos 6 caracteres.</p>
      <AuthForm mode="register" onSuccess={() => navigate(from, { replace: true })} />
      <p className="auth-card__switch">
        ¿Ya tenés cuenta?{' '}
        <Link to="/login" state={{ from }}>
          Iniciá sesión
        </Link>
      </p>
    </section>
  )
}
