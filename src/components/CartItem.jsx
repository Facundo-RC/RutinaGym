import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCart()

  return (
    <li className="cart-item">
      <Link to={`/item/${item.id}`} className="cart-item__image">
        <img src={item.image} alt={item.title} />
      </Link>
      <div className="cart-item__info">
        <Link to={`/item/${item.id}`} className="cart-item__title">
          {item.title}
        </Link>
        <span className="cart-item__unit">{formatPrice(item.price)} c/u</span>
      </div>
      <div className="qty qty--sm">
        <button
          className="qty__btn"
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity <= 1}
          aria-label={`Restar una unidad de ${item.title}`}
        >
          −
        </button>
        <span className="qty__value">{item.quantity}</span>
        <button
          className="qty__btn"
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          disabled={item.quantity >= item.stock}
          aria-label={`Sumar una unidad de ${item.title}`}
        >
          +
        </button>
      </div>
      <strong className="cart-item__subtotal">{formatPrice(item.price * item.quantity)}</strong>
      <button
        className="cart-item__remove"
        onClick={() => removeItem(item.id)}
        aria-label={`Eliminar ${item.title} del carrito`}
        title="Eliminar"
      >
        ✕
      </button>
    </li>
  )
}
