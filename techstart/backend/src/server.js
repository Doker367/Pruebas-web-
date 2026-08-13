// ============================================================
// SERVIDOR PRINCIPAL DE TECHSTART
// ============================================================
//
// Este es el punto de entrada de nuestro backend.
// Aquí configuramos Express, los middlewares y las rutas.
//
// ARQUITECTURA DE LA API:
//
//   Cliente (React)
//       ↓
//       ↓  Petición HTTP (fetch)
//       ↓
//   Express (server.js)  ← Estamos aquí
//       ↓
//       ↓  Middleware (CORS, parseo de JSON)
//       ↓
//   Route (routes/)
//       ↓
//   Controller (controllers/)
//       ↓
//   Service (services/)
//       ↓
//   Data (data/)
//       ↓
//       ↓  Respuesta JSON
//       ↓
//   Cliente (React)
//
// ============================================================

// dotenv carga las variables de entorno del archivo .env
// en process.env. Esto nos permite configurar el puerto
// y otros valores sin escribirlos directamente en el código.
import "dotenv/config";

import express from "express";
import cors from "cors";

// Importamos las rutas de nuestra API.
import courseRoutes from "./routes/courseRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";

// Importamos los middlewares de manejo de errores.
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

// Creamos la aplicación Express.
// Esta instancia será la encargada de recibir y responder
// todas las peticiones HTTP que lleguen a nuestro servidor.
const app = express();

// Leemos el puerto desde las variables de entorno.
// Si no está definido, usamos 3000 como valor por defecto.
const PORT = process.env.PORT || 3000;

// ============================================================
// MIDDLEWARES GLOBALES
// ============================================================
//
// Los middlewares globales se ejecutan en CADA petición,
// antes de que lleguen a las rutas.

// CORS (Cross-Origin Resource Sharing):
// Por defecto, los navegadores bloquean peticiones desde
// un dominio diferente (por ejemplo, de localhost:5173 a localhost:3000).
// CORS permite que nuestro frontend se comunique con el backend.
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);

// express.json() parsea el body de las peticiones que vengan
// con Content-Type: application/json.
// Sin esto, req.body sería undefined en los controllers.
app.use(express.json());

// ============================================================
// RUTAS
// ============================================================
//
// Asociamos cada prefijo de URL a su conjunto de rutas.
//
// Todas las rutas de cursos empiezan con /api/courses
// Todas las rutas de health empiezan con /api/health

app.use("/api/courses", courseRoutes);
app.use("/api/health", healthRoutes);

// Ruta raíz: mensaje de bienvenida.
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenido a la API de TechStart",
    endpoints: {
      health: "/api/health",
      courses: "/api/courses",
      courseById: "/api/courses/:id",
    },
  });
});

// ============================================================
// MIDDLEWARES DE ERROR
// ============================================================
//
// IMPORTANTE: Estos middlewares deben ir DESPUÉS de las rutas.
//
// 1. notFound: captura peticiones a rutas que no existen.
// 2. errorHandler: captura errores no controlados en las rutas.

app.use(notFound);
app.use(errorHandler);

// ============================================================
// INICIO DEL SERVIDOR
// ============================================================
//
// app.listen() pone al servidor a escuchar peticiones
// en el puerto especificado.

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor de TechStart ejecutándose`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`📋 Health: http://localhost:${PORT}/api/health`);
  console.log(`📚 Cursos: http://localhost:${PORT}/api/courses\n`);
});
