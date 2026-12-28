import { useState } from 'react'

const INITIAL = { name: '', lastName: '', phone: '', address: '', city: '', notes: '' }

const validate = (values) => {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Ingresá tu nombre.'
  if (values.lastName.trim().length < 2) errors.lastName = 'Ingresá tu apellido.'
  if (!/^[0-9+\s-]{8,15}$/.test(values.phone.trim())) errors.phone = 'Ingresá un teléfono válido (8 a 15 dígitos).'
  if (values.address.trim().length < 5) errors.address = 'Ingresá la dirección de entrega.'
  if (values.city.trim().length < 2) errors.city = 'Ingresá la ciudad o departamento.'
  return errors
}

export default function CheckoutForm({ email, submitting, error, onSubmit }) {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((errs) => ({ ...errs, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]))
    onSubmit(clean)
  }

  const field = (name, label, props = {}) => (
    <label className={`field ${errors[name] ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input name={name} value={values[name]} onChange={handleChange} {...props} />
      {errors[name] && <small className="field__error">{errors[name]}</small>}
    </label>
  )

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Email de la cuenta</span>
        <input value={email} readOnly disabled />
      </label>
      <div className="form__row">
        {field('name', 'Nombre *', { autoComplete: 'given-name' })}
        {field('lastName', 'Apellido *', { autoComplete: 'family-name' })}
      </div>
      {field('phone', 'Teléfono *', { type: 'tel', autoComplete: 'tel', placeholder: '099 123 456' })}
      {field('address', 'Dirección de entrega *', { autoComplete: 'street-address' })}
      {field('city', 'Ciudad / Departamento *', { autoComplete: 'address-level2' })}
      <label className="field">
        <span>Notas para la entrega (opcional)</span>
        <textarea name="notes" rows={3} value={values.notes} onChange={handleChange} />
      </label>

      {error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
        {submitting ? 'Generando orden...' : 'Confirmar compra'}
      </button>
    </form>
  )
}
