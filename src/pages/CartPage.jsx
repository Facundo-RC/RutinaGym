import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import CartSummary from '../components/CartSummary'
import Message from '../components/Message'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { cart, clearCart } = useCart()

  if (cart.length === 0) {
    return (
      <Message
        title="Tu carrito está vacío"
        text="Todavía no agregaste productos."
        linkTo="/"
        linkText="Ir al catálogo"
      />
    )
  }

  return (
    <section>
      <h1 className="section-title">Tu carrito</h1>
      <div className="layout-2">
        <div>
          <ul className="cart-list">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <div className="actions">
            <button className="btn btn--danger" onClick={clearCart}>
              Vaciar carrito
            </button>
            <Link to="/" className="btn btn--outline">
              Seguir comprando
            </Link>
          </div>
        </div>
        <CartSummary>
          <Link to="/checkout" className="btn btn--primary btn--block">
            Finalizar compra
          </Link>
        </CartSummary>
      </div>
    </section>
  )
}
