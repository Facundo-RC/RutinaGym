import { useState } from 'react'
import { Link } from 'react-router-dom'
import ItemCount from './ItemCount'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import { getCategoryLabel } from '../utils/categories'

export default function ItemDetail({ product }) {
  const { addItem, getQuantityInCart } = useCart()
  const [added, setAdded] = useState(0)

  const inCart = getQuantityInCart(product.id)
  const available = Math.max(product.stock - inCart, 0)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setAdded(quantity)
  }

  return (
    <article className="detail">
      <div className="detail__image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="detail__info">
        <Link to={`/category/${product.category}`} className="card__category">
          {getCategoryLabel(product.category)}
        </Link>
        <h1>{product.title}</h1>
        <p className="detail__price">{formatPrice(product.price)}</p>
        <p className="detail__description">{product.description}</p>
        <p className={`detail__stock ${product.stock === 0 ? 'is-out' : ''}`}>
          {product.stock === 0 ? 'Sin stock' : `Stock disponible: ${product.stock}`}
          {inCart > 0 && ` · Ya tenés ${inCart} en el carrito`}
        </p>

        {added > 0 ? (
          <div className="detail__added">
            <p>
              ✓ Agregaste {added} {added === 1 ? 'unidad' : 'unidades'} al carrito.
            </p>
            <div className="actions">
              <Link to="/cart" className="btn btn--primary">
                Ir al carrito
              </Link>
              <Link to="/" className="btn btn--outline">
                Seguir comprando
              </Link>
            </div>
          </div>
        ) : product.stock === 0 ? (
          <p className="notice">Este producto no tiene stock por el momento.</p>
        ) : available === 0 ? (
          <div className="detail__added">
            <p className="notice">Ya agregaste todo el stock disponible de este producto.</p>
            <Link to="/cart" className="btn btn--primary">
              Ir al carrito
            </Link>
          </div>
        ) : (
          <ItemCount max={available} onAdd={handleAdd} />
        )}
      </div>
    </article>
  )
}
