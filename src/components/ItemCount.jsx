import { useState } from 'react'

export default function ItemCount({ max, initial = 1, onAdd }) {
  const [count, setCount] = useState(Math.min(initial, max))

  if (max <= 0) return null

  return (
    <div className="item-count">
      <div className="qty">
        <button
          className="qty__btn"
          onClick={() => setCount((c) => c - 1)}
          disabled={count <= 1}
          aria-label="Restar una unidad"
        >
          −
        </button>
        <span className="qty__value" aria-live="polite">
          {count}
        </span>
        <button
          className="qty__btn"
          onClick={() => setCount((c) => c + 1)}
          disabled={count >= max}
          aria-label="Sumar una unidad"
        >
          +
        </button>
      </div>
      <button className="btn btn--primary" onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  )
}
