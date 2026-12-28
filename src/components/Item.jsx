import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/format'
import { getCategoryLabel } from '../utils/categories'

export default function Item({ product }) {
  const { id, title, price, image, stock, category } = product

  return (
    <article className="card">
      <Link to={`/item/${id}`} className="card__image">
        <img src={image} alt={title} loading="lazy" />
        {stock === 0 && <span className="card__tag card__tag--out">Sin stock</span>}
        {stock > 0 && stock <= 5 && <span className="card__tag">Últimas {stock}</span>}
      </Link>
      <div className="card__body">
        <span className="card__category">{getCategoryLabel(category)}</span>
        <h3 className="card__title">{title}</h3>
        <p className="card__price">{formatPrice(price)}</p>
        <Link to={`/item/${id}`} className="btn btn--outline btn--block">
          Ver detalle
        </Link>
      </div>
    </article>
  )
}
