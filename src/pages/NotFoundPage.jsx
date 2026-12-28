import Message from '../components/Message'

export default function NotFoundPage() {
  return (
    <Message
      type="warning"
      title="Página no encontrada"
      text="La dirección que ingresaste no existe."
      linkTo="/"
      linkText="Volver al inicio"
    />
  )
}
