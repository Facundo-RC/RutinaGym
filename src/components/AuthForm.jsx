import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAuthErrorMessage } from '../utils/authErrors'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function AuthForm({ mode = 'login', onSuccess }) {
  const { login, register } = useAuth()
  const isRegister = mode === 'register'

  const [values, setValues] = useState({ email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const validate = () => {
    if (!EMAIL_RE.test(values.email.trim())) return 'Ingresá un email válido.'
    if (values.password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.'
    if (isRegister && values.password !== values.confirm) return 'Las contraseñas no coinciden.'
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }
    setError('')
    setSubmitting(true)
    try {
      const action = isRegister ? register : login
      await action(values.email.trim(), values.password)
      onSuccess?.()
    } catch (err) {
      setError(getAuthErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          required
        />
      </label>
      <label className="field">
        <span>Contraseña</span>
        <input
          type="password"
          name="password"
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          value={values.password}
          onChange={handleChange}
          required
          minLength={6}
        />
      </label>
      {isRegister && (
        <label className="field">
          <span>Repetir contraseña</span>
          <input
            type="password"
            name="confirm"
            autoComplete="new-password"
            value={values.confirm}
            onChange={handleChange}
            required
          />
        </label>
      )}

      {error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
        {submitting
          ? isRegister
            ? 'Creando cuenta...'
            : 'Ingresando...'
          : isRegister
            ? 'Crear cuenta'
            : 'Iniciar sesión'}
      </button>
    </form>
  )
}
