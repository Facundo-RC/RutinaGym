import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function CartSummary({ children }) {
  const { cart, totalQuantity, totalPrice } = useCart()

  return (
    <aside className="summary">
      <h3>Resumen</h3>
      <ul className="summary__list">
        {cart.map((item) => (
          <li key={item.id}>
            <span>
              {item.quantity} × {item.title}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="summary__row">
        <span>Unidades</span>
        <span>{totalQuantity}</span>
      </div>
      <div className="summary__row summary__total">
        <span>Total</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>
      {children}
    </aside>
  )
}
