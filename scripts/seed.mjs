// Carga (o actualiza) los productos de scripts/products.json en la colección "products" de Firestore.
// Uso: npm run seed   (lee las variables del archivo .env)
import { readFile } from 'node:fs/promises'
import { initializeApp } from 'firebase/app'
import { getFirestore, doc, writeBatch } from 'firebase/firestore'

const config = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
}

if (!config.apiKey || !config.projectId) {
  console.error('Faltan las variables VITE_FIREBASE_* en el archivo .env')
  process.exit(1)
}

const products = JSON.parse(await readFile(new URL('./products.json', import.meta.url), 'utf8'))
const db = getFirestore(initializeApp(config))
const batch = writeBatch(db)

for (const { id, ...data } of products) {
  batch.set(doc(db, 'products', id), data)
}

try {
  await batch.commit()
  console.log(`Listo: ${products.length} productos cargados en Firestore.`)
  process.exit(0)
} catch (error) {
  console.error('No se pudieron cargar los productos:', error.message)
  console.error('¿Firestore está en "modo de prueba"? Cargá los productos antes de publicar las reglas finales.')
  process.exit(1)
}
