# TechStart

Plataforma educativa para aprender desarrollo web moderno.

## ¿Qué es este proyecto?

TechStart es un proyecto educativo que muestra cómo se estructura una aplicación web moderna con frontend y backend separados. El código está comentado para facilitar el aprendizaje.

## Tecnologías

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- React Router v6

**Backend:**
- Node.js
- Express
- CORS
- dotenv

## Estructura del proyecto

```
techstart/
├── frontend/               → Aplicación React
│   ├── public/             → Archivos estáticos
│   ├── src/
│   │   ├── assets/         → Imágenes, fuentes, etc.
│   │   ├── components/     → Componentes reutilizables
│   │   ├── pages/          → Páginas de la aplicación
│   │   ├── layouts/        → Layouts que envienen páginas
│   │   ├── services/       → Comunicación con la API
│   │   ├── hooks/          → Custom hooks de React
│   │   ├── App.jsx         → Componente raíz con rutas
│   │   ├── main.jsx        → Punto de entrada de React
│   │   └── index.css       → Estilos globales con Tailwind
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                → API REST con Express
│   ├── src/
│   │   ├── controllers/    → Manejadores de peticiones
│   │   ├── routes/         → Definición de endpoints
│   │   ├── services/       → Lógica de negocio
│   │   ├── data/           → Datos simulados (mock)
│   │   ├── middleware/     → Middlewares (errores, 404)
│   │   └── server.js       → Punto de entrada del servidor
│   └── package.json
│
├── package.json            → Scripts para iniciar todo
├── .gitignore
└── README.md
```

### ¿Para qué sirve cada carpeta?

| Carpeta | Función |
|---------|---------|
| `components/` | Componentes reutilizables de React (Navbar, Footer, CourseCard, etc.) |
| `pages/` | Páginas completas que se muestran en cada ruta |
| `layouts/` | Envuelven páginas con elementos comunes (Navbar + Footer) |
| `services/` | Funciones que hacen peticiones HTTP al backend |
| `hooks/` | Custom hooks de React para reutilizar lógica |
| `controllers/` | Reciben peticiones HTTP y llaman a los services |
| `routes/` | Mapean URLs a controllers |
| `services/` (backend) | Contienen la lógica de acceso a datos |
| `data/` | Datos simulados (en producción sería una base de datos) |
| `middleware/` | Funciones que se ejecutan antes de los controllers |

## Instalación

### 1. Clonar el proyecto

```bash
git clone <url-del-repositorio>
cd techstart
```

### 2. Instalar dependencias

```bash
npm run install:all
```

O manualmente:

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

# Dependencias del proyecto raíz (concurrently)
cd ..
npm install
```

## Ejecución

### Iniciar todo junto

```bash
npm run dev
```

Esto ejecuta frontend y backend simultáneamente.

### Iniciar por separado

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### URLs

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Health check: http://localhost:3000/api/health
- Cursos: http://localhost:3000/api/courses

## Cómo funciona la comunicación

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                      │
│                                                          │
│  Página Courses.jsx                                      │
│       ↓                                                  │
│  Llama a courseService.getCourses()                      │
│       ↓                                                  │
│  fetch("http://localhost:3000/api/courses")              │
└───────────────────────┬─────────────────────────────────┘
                        │
                        │ HTTP GET /api/courses
                        ↓
┌─────────────────────────────────────────────────────────┐
│                   BACKEND (Express)                      │
│                                                          │
│  server.js recibe la petición                            │
│       ↓                                                  │
│  Middleware CORS valida el origen                         │
│       ↓                                                  │
│  courseRoutes.js mapea GET / → controller                │
│       ↓                                                  │
│  courseController.getCourses()                           │
│       ↓                                                  │
│  courseService.getAllCourses()                            │
│       ↓                                                  │
│  Devuelve datos desde data/courses.js                    │
│       ↓                                                  │
│  res.json(courses)                                       │
└───────────────────────┬─────────────────────────────────┘
                        │
                        │ JSON Response
                        ↓
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                      │
│                                                          │
│  courseService recibe el JSON                            │
│       ↓                                                  │
│  useFetch actualiza el estado (data, loading, error)     │
│       ↓                                                  │
│  React re-renderiza la página con los datos              │
│       ↓                                                  │
│  Se muestran las tarjetas de cursos                      │
└─────────────────────────────────────────────────────────┘
```

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/health` | Verifica que la API funciona |
| GET | `/api/courses` | Devuelve todos los cursos |
| GET | `/api/courses/:id` | Devuelve un curso por ID |

## Conceptos que puedes aprender

### Frontend (React)

- **Componentes**: Piezas reutilizables de interfaz (CourseCard, Navbar)
- **Props**: Pasar datos de un componente padre a un hijo
- **useState**: Manejar estado local (datos, loading, error)
- **useEffect**: Ejecutar código al montar un componente (cargar datos)
- **useParams**: Leer parámetros de la URL (/cursos/:id)
- **React Router**: Navegar entre páginas sin recargar
- **Custom Hooks**: Reutilizar lógica entre componentes (useFetch)
- **Renderizado condicional**: Mostrar loading, error o datos según el estado
- **Renderizado de listas**: Usar .map() para mostrar arrays de datos

### Backend (Express)

- **Servidor HTTP**: Crear un servidor con Express
- **Rutas**: Mapear URLs a funciones controladoras
- **Controllers**: Manejar peticiones y enviar respuestas
- **Services**: Separar la lógica de acceso a datos
- **Middleware**: Funciones que se ejecutan antes de las rutas
- **CORS**: Permitir comunicación entre frontend y backend
- **JSON**: Formato estándar de comunicación
- **Variables de entorno**: Configuración sin código
- **Códigos HTTP**: 200 (ok), 404 (no encontrado), 500 (error)

### Arquitectura

- **Separación de responsabilidades**: Cada archivo hace una cosa
- **Frontend/Backend separados**: Comunican por HTTP
- **Capas**: Route → Controller → Service → Data
- **Reutilización**: Componentes y servicios reutilizables
- **Escalabilidad**: Fácil agregar nuevas rutas o páginas

## Siguientes pasos (ejercicios sugeridos)

1. **Agregar un formulario de contacto** en la página "Acerca de"
2. **Implementar búsqueda** de cursos por nombre
3. **Agregar filtro por categoría** en la página de cursos
4. **Crear un sistema de favoritos** con localStorage
5. **Conectar una base de datos** real (MongoDB o PostgreSQL)
6. **Implementar autenticación** con JWT
7. **Agregar paginación** en la lista de cursos
8. **Crear un dashboard de administración** para gestionar cursos
9. **Implementar tests** con Vitest o Jest
10. **Deploy** en Vercel (frontend) y Railway (backend)

## Licencia

Proyecto educativo de uso libre.
