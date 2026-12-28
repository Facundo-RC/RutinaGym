import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ItemList from './ItemList'
import Loader from './Loader'
import Message from './Message'
import { getProducts } from '../services/products'
import { CATEGORIES, getCategoryLabel } from '../utils/categories'

export default function ItemListContainer() {
  const { categoryId } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retry, setRetry] = useState(0)
  const [loadedFor, setLoadedFor] = useState(undefined)

  const validCategory = !categoryId || CATEGORIES.some((c) => c.id === categoryId)

  useEffect(() => {
    if (!validCategory) return
    let active = true
    setLoading(true)
    setError(null)

    getProducts(categoryId)
      .then((data) => {
        if (!active) return
        setProducts(data)
        setLoadedFor(categoryId ?? 'all')
      })
      .catch(() => active && setError('No pudimos cargar los productos. Revisá tu conexión.'))
      .finally(() => active && setLoading(false))

    return () => {
      active = false
    }
  }, [categoryId, validCategory, retry])

  if (!validCategory) {
    return (
      <Message
        type="warning"
        title="Categoría inexistente"
        text={`No encontramos la categoría "${categoryId}".`}
        linkTo="/"
        linkText="Ver todo el catálogo"
      />
    )
  }

  const title = categoryId ? getCategoryLabel(categoryId) : 'Todo para tu rutina'

  return (
    <section>
      {!categoryId && (
        <div className="hero">
          <p className="hero__kicker">Entrená mejor</p>
          <h1>Suplementos, equipamiento y ropa para cada rutina</h1>
          <p>Envíos a todo Uruguay. Elegí lo que necesitás y armá tu pedido en minutos.</p>
        </div>
      )}

      <h2 className="section-title">{title}</h2>

      {loading || (loadedFor !== (categoryId ?? 'all') && !error) ? (
        <Loader text="Cargando productos..." />
      ) : error ? (
        <Message type="error" title="Algo salió mal" text={error}>
          <button className="btn btn--primary" onClick={() => setRetry((n) => n + 1)}>
            Reintentar
          </button>
        </Message>
      ) : products.length === 0 ? (
        <Message
          title="No hay productos en esta categoría"
          text="Estamos reponiendo. Mientras tanto, mirá el resto del catálogo."
          linkTo="/"
          linkText="Ver todo"
        />
      ) : (
        <ItemList products={products} />
      )}
    </section>
  )
}
