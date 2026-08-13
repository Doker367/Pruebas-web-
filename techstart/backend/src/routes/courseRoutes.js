// ============================================================
// ROUTES: courseRoutes
// ============================================================
//
// Las rutas definen los endpoints de nuestra API.
// Mapean una URL + método HTTP a un controller específico.
//
// Ejemplo:
//   GET /api/courses     → courseController.getCourses
//   GET /api/courses/:id → courseController.getCourseById
//
// Express Router nos permite agrupar rutas relacionadas
// en archivos separados, manteniendo el código organizado.
// ============================================================

import { Router } from "express";
import * as courseController from "../controllers/courseController.js";

const router = Router();

// GET /api/courses
// Devuelve todos los cursos disponibles.
router.get("/", courseController.getCourses);

// GET /api/courses/:id
// Devuelve un curso específico por su ID.
// Los dos puntos (:) indican que "id" es un parámetro dinámico.
router.get("/:id", courseController.getCourseById);

export default router;
