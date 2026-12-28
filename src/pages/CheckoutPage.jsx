import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import CartSummary from '../components/CartSummary'
import CheckoutForm from '../components/CheckoutForm'
import Loader from '../components/Loader'
import Message from '../components/Message'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { createOrder, StockError } from '../services/orders'

export default function CheckoutPage() {
  const { user, authLoading } = useAuth()
  const { cart, totalPrice, clearCart } = useCart()
  const [orderId, setOrderId] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleConfirm = async (buyer) => {
    if (cart.length === 0) return
    setSubmitting(true)
    setError('')
    try {
      const id = await createOrder({ user, buyer, items: cart, total: totalPrice })
      setOrderId(id)
      clearCart() // recién acá, cuando Firestore confirmó la orden
    } catch (err) {
      setError(
        err instanceof StockError
          ? err.message
          : 'No pudimos generar la orden. Tus productos siguen en el carrito; intentá de nuevo en unos segundos.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (orderId) {
    return (
      <Message type="success" title="¡Compra confirmada!" linkTo="/" linkText="Volver a la tienda">
        <p>Tu orden se generó correctamente. Guardá este código de seguimiento:</p>
        <p className="order-id">{orderId}</p>
        <p className="muted">Te vamos a contactar a {user?.email} para coordinar la entrega.</p>
      </Message>
    )
  }

  if (authLoading) return <Loader text="Verificando sesión..." />

  if (cart.length === 0) {
    return (
      <Message
        title="No hay productos para comprar"
        text="Agregá productos al carrito antes de finalizar la compra."
        linkTo="/"
        linkText="Ir al catálogo"
      />
    )
  }

  return (
    <section>
      <h1 className="section-title">Finalizar compra</h1>
      <div className="layout-2">
        <div className="panel">
          {user ? (
            <>
              <h2>Datos de entrega</h2>
              <CheckoutForm
                email={user.email}
                submitting={submitting}
                error={error}
                onSubmit={handleConfirm}
              />
            </>
          ) : (
            <>
              <h2>Iniciá sesión para continuar</h2>
              <p className="muted">
                Necesitás una cuenta para generar la orden. Tu carrito se mantiene mientras ingresás.
              </p>
              <AuthForm mode="login" />
              <p className="auth-card__switch">
                ¿No tenés cuenta?{' '}
                <Link to="/register" state={{ from: '/checkout' }}>
                  Registrate
                </Link>
              </p>
            </>
          )}
        </div>
        <CartSummary>
          <Link to="/cart" className="btn btn--outline btn--block">
            Editar carrito
          </Link>
        </CartSummary>
      </div>
    </section>
  )
}
