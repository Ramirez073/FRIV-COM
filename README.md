# FRIV!COM

Breve descripción de qué hace la aplicación y su propósito principal.

## 🛠️ Tecnologías utilizadas

- **Frontend:** React, Vite, Bootstrap (`6.0.0-alpha.2`)
- **Backend:** Node.js, Express, Firebase Admin (Firestore) [1.2.4]
- **Base de datos:** Cloud Firestore (Local Emulator Suite para desarrollo) [1.1.2]
- **Gestor de paquetes:** npm

## 📁 Estructura del proyecto

```text
├── backend/          # Servidor API con Node.js y Express (incluye db.js y .env)
├── frontend/         # Aplicación web con React, Vite y Bootstrap
├── seed-data/        # Carpeta semilla de datos para el emulador de Firestore
├── firebase.json     # Configuración de Firebase y Emuladores locales
├── .gitignore        # Archivos y carpetas ignorados por Git (incluye node_modules y .env)
└── README.md
```

## 📋 Requisitos previos

- [Node.js](https://nodejs.org) (versión 18 o superior recomendada)
- npm (incluido con Node.js)
- **Java JDK** (Requerido para ejecutar el emulador de Firestore localmente) [1.1.3]
- **Firebase CLI** (Instalado globalmente ejecutando `npm install -g firebase-tools`) [1.1.1]
- Git

---

## 🚀 Instalación y configuración

1. **Clona el repositorio:**

   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd <NOMBRE_DE_LA_CARPETA>
   ```

2. **Configura e instala el Backend:**

   ```bash
   cd backend
   npm install
   ```

   Crea tu archivo local de variables de entorno copiando nuestra plantilla:

   ```bash
   cp .env.example .env
   ```

3. **Configura e instala el Frontend:**
   Regresa a la raíz del proyecto y entra a la carpeta del frontend:
   ```bash
   cd ../frontend
   npm install
   ```
   _(Nota: Si necesitas instalar Bootstrap manualmente en el frontend, ejecuta `npm i bootstrap@6.0.0-alpha.2`)._

---

## Estilos con Bootstrap

El proyecto utiliza **Bootstrap (`6.0.0-alpha.2`)** en el frontend. Asegúrate de mantener su importación en el punto de entrada de React (`src/main.jsx` o `src/App.jsx`):

```js
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Opcional, necesario para modales, dropdowns, etc.
```

---

## Cómo ejecutar el proyecto en desarrollo

Para trabajar en el proyecto con conexión a la base de datos de pruebas local, necesitarás ejecutar estos tres procesos en **tres terminales separadas**:

### Terminal 1: Base de Datos Local (Firebase Emulator)

Desde la raíz del proyecto, enciende tu Firestore local cargando la semilla de datos:

```bash
firebase emulators:start --import=./seed-data
```

_(Esto habilitará la base de datos en el puerto `8080` y el panel visual de control en `http://localhost:4000`)_.

### Terminal 2: Backend (Express)

Desde la carpeta del backend, arranca tu servidor de Node:

```bash
cd backend
node server.js
```

_(El servidor leerá tu `.env` y se conectará automáticamente al emulador de Firestore de forma 100% segura)_ [1.1.2].

### Terminal 3: Frontend (React + Vite)

Desde la carpeta del frontend, ejecuta:

```bash
cd frontend
npm run dev
```

La aplicación estará disponible normalmente en `http://localhost:5173`.
