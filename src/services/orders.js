import { collection, doc, runTransaction, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

export class StockError extends Error {
  constructor(title, available) {
    super(
      available > 0
        ? `Solo quedan ${available} unidades de "${title}". Ajustá la cantidad en el carrito.`
        : `"${title}" se quedó sin stock. Quitalo del carrito para continuar.`,
    )
    this.name = 'StockError'
  }
}

/**
 * Crea la orden y descuenta el stock en una sola transacción.
 * Si algo falla, no se guarda nada y el carrito queda intacto.
 */
export async function createOrder({ user, buyer, items, total }) {
  const orderRef = doc(collection(db, 'orders'))

  await runTransaction(db, async (tx) => {
    const productRefs = items.map((item) => doc(db, 'products', item.id))
    const snapshots = await Promise.all(productRefs.map((ref) => tx.get(ref)))

    snapshots.forEach((snap, i) => {
      const item = items[i]
      const stock = snap.exists() ? snap.data().stock : 0
      if (stock < item.quantity) throw new StockError(item.title, stock)
    })

    snapshots.forEach((snap, i) => {
      tx.update(productRefs[i], { stock: snap.data().stock - items[i].quantity })
    })

    tx.set(orderRef, {
      buyer: { ...buyer, uid: user.uid, email: user.email },
      items: items.map(({ id, title, price, quantity }) => ({
        id,
        title,
        price,
        quantity,
        subtotal: price * quantity,
      })),
      total,
      status: 'generada',
      createdAt: serverTimestamp(),
    })
  })

  return orderRef.id
}
