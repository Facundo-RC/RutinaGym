import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartWidget() {
  const { totalQuantity } = useCart()

  return (
    <Link to="/cart" className="cart-widget" aria-label={`Carrito: ${totalQuantity} productos`}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM5.2 4l.4 2H20a1 1 0 0 1 1 1.2l-1.4 7A2 2 0 0 1 17.6 16H8a2 2 0 0 1-2-1.6L3.6 3H2a1 1 0 0 1 0-2h2.4a1 1 0 0 1 1 .8L5.2 4Z"
        />
      </svg>
      {totalQuantity > 0 && <span className="cart-widget__badge">{totalQuantity}</span>}
    </Link>
  )
}
