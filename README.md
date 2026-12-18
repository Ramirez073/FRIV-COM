# Nombre del Proyecto

Breve descripción de qué hace la aplicación y su propósito principal.

## 🛠️ Tecnologías utilizadas

* **Frontend:** React, Vite, Bootstrap (`6.0.0-alpha.2`)
* **Backend:** Node.js, Express
* **Gestor de paquetes:** npm

## 📁 Estructura del proyecto

```text
├── backend/          # Servidor API con Node.js y Express
├── frontend/         # Aplicación web con React, Vite y Bootstrap
├── .gitignore        # Archivos y carpetas ignorados por Git (incluye node_modules y .env)
└── README.md
```

## 📋 Requisitos previos

* [Node.js](https://nodejs.org) (versión 18 o superior recomendada)
* npm (incluido con Node.js)
* Git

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
   *(Opcional: Si usas variables de entorno, crea un archivo `.env` basado en `.env.example` antes de iniciar).*

3. **Configura e instala el Frontend (incluye Bootstrap):**
   Abre otra terminal (o regresa a la raíz) y entra a la carpeta del frontend:
   ```bash
   cd frontend
   npm install
   ```
   *(Nota: Si necesitas instalar Bootstrap manualmente en el frontend, ejecuta `npm i bootstrap@6.0.0-alpha.2`).*

## Estilos con Bootstrap

El proyecto utiliza **Bootstrap (`6.0.0-alpha.2`)** en el frontend. Asegúrate de mantener su importación en el punto de entrada de React (`src/main.jsx` o `src/App.jsx`):

```js
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Opcional, necesario para modales, dropdowns, etc.
```

## Cómo ejecutar el proyecto en desarrollo

Para trabajar en el proyecto, necesitarás ejecutar ambos servidores en **dos terminales separadas**:

### Terminal 1: Backend (Express)
```bash
cd backend
npm star server.js
```
*(Nota: server.js aun no ha sido creado).*

### Terminal 2: Frontend (React + Vite)
```bash
cd frontend
npm run dev
```
La aplicación estará disponible normalmente en `http://localhost:5173`.
