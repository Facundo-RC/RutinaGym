import { collection, doc, getDoc, getDocs, query, where, orderBy } from 'firebase/firestore'
import { db } from '../firebase/config'

const productsRef = () => collection(db, 'products')

export async function getProducts(categoryId) {
  const q = categoryId
    ? query(productsRef(), where('category', '==', categoryId))
    : query(productsRef(), orderBy('title'))
  const snapshot = await getDocs(q)
  const products = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
  return categoryId ? products.sort((a, b) => a.title.localeCompare(b.title)) : products
}

export async function getProductById(id) {
  const snapshot = await getDoc(doc(db, 'products', id))
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null
}
