import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ItemDetail from './ItemDetail'
import Loader from './Loader'
import Message from './Message'
import { getProductById } from '../services/products'

export default function ItemDetailContainer() {
  const { itemId } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    getProductById(itemId)
      .then((data) => active && setProduct(data))
      .catch(() => active && setError('No pudimos cargar el producto. Intentá de nuevo.'))
      .finally(() => active && setLoading(false))

    return () => {
      active = false
    }
  }, [itemId])

  if (loading) return <Loader text="Cargando producto..." />

  if (error) {
    return <Message type="error" title="Algo salió mal" text={error} linkTo="/" linkText="Volver al catálogo" />
  }

  if (!product) {
    return (
      <Message
        type="warning"
        title="Producto no encontrado"
        text="El producto que buscás no existe o ya no está disponible."
        linkTo="/"
        linkText="Volver al catálogo"
      />
    )
  }

  return <ItemDetail product={product} />
}
