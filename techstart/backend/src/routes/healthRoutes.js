// ============================================================
// ROUTES: healthRoutes
// ============================================================
//
// Un endpoint de "health check" es una buena práctica.
// Permite verificar rápidamente si la API está funcionando.
//
// Herramientas de monitoreo, balanceadores de carga y
// desarrolladores usan estos endpoints para comprobar
// que el servidor está activo y respondiendo.
// ============================================================

import { Router } from "express";

const router = Router();

// GET /api/health
// Devuelve un mensaje indicando que la API está activa.
router.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "API funcionando correctamente",
    timestamp: new Date().toISOString(),
  });
});

export default router;
