# RUTINAGYM — E-commerce con React + Firebase

Tienda online de suplementos, accesorios, equipamiento e indumentaria para entrenar.
Proyecto final del curso de React.

**Stack:** React 19 · Vite · React Router · Context API · Cloud Firestore · Firebase Authentication · Vercel

## Funcionalidades

- Catálogo general y filtrado por categoría (`/`, `/category/:categoryId`), con productos desde Firestore
- Detalle de producto (`/item/:itemId`) con selector de cantidad que respeta el stock
- Carrito con Context: agregar, cambiar cantidad, eliminar, vaciar, unidades y total. Se guarda en el navegador, así no se pierde al iniciar sesión o recargar
- Registro, inicio y cierre de sesión con email y contraseña (`/register`, `/login`); la sesión se mantiene al recargar
- Checkout con renderizado condicional (`/checkout`): sin sesión muestra el login; con sesión, el formulario de entrega
- La orden se guarda en la colección `orders` con una transacción que además descuenta el stock. El carrito se vacía solo cuando Firestore confirma
- Loaders y mensajes de error en catálogo, detalle, sesión y compra; página 404
- Diseño responsive (escritorio y celular)

## Estructura

```
src/
  components/   NavBar, CartWidget, ItemListContainer, ItemList, Item,
                ItemDetailContainer, ItemDetail, ItemCount, CartItem,
                CartSummary, AuthForm, CheckoutForm, Loader, Message, Footer
  pages/        CartPage, CheckoutPage, LoginPage, RegisterPage, NotFoundPage
  context/      CartContext, AuthContext
  services/     products.js (lecturas), orders.js (creación de órdenes)
  firebase/     config.js (lee las variables VITE_FIREBASE_*)
scripts/        products.json + seed.mjs (carga los productos en Firestore)
firestore.rules Reglas de seguridad
vercel.json     Hace que las rutas internas funcionen al recargar
```

---

## Puesta en marcha

### 1. Crear el proyecto en Firebase

1. Entrá a https://console.firebase.google.com → **Agregar proyecto** (por ejemplo `rutinagym`). Google Analytics no hace falta.
2. **Compilación → Firestore Database → Crear base de datos** → ubicación `southamerica-east1` (São Paulo) → **Comenzar en modo de prueba**.
3. **Compilación → Authentication → Comenzar → Correo electrónico/contraseña → Habilitar → Guardar**.
4. **Configuración del proyecto (⚙️) → Tus apps → ícono Web `</>`** → registrá la app → copiá los valores de `firebaseConfig`.

### 2. Variables de entorno

Copiá `.env.example` como `.env` y completalo con los valores del paso anterior:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### 3. Instalar y cargar los productos

```bash
npm install
npm run seed     # sube los 15 productos a la colección "products"
npm run dev      # http://localhost:5173
```

> `npm run seed` necesita Node 20.6 o superior y Firestore en modo de prueba.

### 4. Publicar las reglas de seguridad

Con los productos ya cargados, en **Firestore → Reglas** pegá el contenido de `firestore.rules` y tocá **Publicar**.
Así nadie puede modificar los productos, y cada usuario solo puede crear y leer sus propias órdenes.

### 5. Desplegar en Vercel

1. Subí el proyecto a un repositorio de GitHub (el `.env` **no** se sube, ya está en `.gitignore`).
2. En https://vercel.com → **Add New → Project** → importá el repo. Vercel detecta Vite solo.
3. En **Environment Variables** cargá las mismas 6 variables `VITE_FIREBASE_*` del `.env`.
4. **Deploy**. Vas a obtener una URL tipo `https://rutinagym.vercel.app`.
5. En Firebase: **Authentication → Configuración → Dominios autorizados → Agregar dominio** → pegá el dominio de Vercel (sin `https://`).

Si cambiás variables en Vercel después del primer deploy, hacé **Redeploy** para que tomen efecto.

### 6. Prueba final en la URL publicada

Catálogo → categoría → detalle → agregar al carrito → checkout sin sesión → registrarse/iniciar sesión → completar el formulario → confirmar → ver el ID de la orden → revisar en Firestore la colección `orders`. Probá también recargar estando en `/item/...`, `/cart` y `/checkout`, y abrir la página desde el celular.
