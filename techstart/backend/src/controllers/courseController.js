// ============================================================
// CONTROLLER: courseController
// ============================================================
//
// El controller es la capa intermedia entre las rutas y los services.
//
// Su responsabilidad es:
//   1. Recibir la petición HTTP (req, res)
//   2. Extraer los datos necesarios (parámetros, body, query)
//   3. Llamar al service correspondiente
//   4. Devolver la respuesta al cliente (res.json)
//
// FLUJO:
//   Route → Controller → Service → Datos → Response
//
// ¿Por qué no poner todo en las rutas?
// Separar la lógica en controllers hace el código más organizado,
// testeable y fácil de mantener.
// ============================================================

import * as courseService from "../services/courseService.js";

// getCourses: Maneja la petición GET /api/courses
// Devuelve la lista completa de cursos.
function getCourses(req, res) {
  const courses = courseService.getAllCourses();
  res.json(courses);
}

// getCourseById: Maneja la petición GET /api/courses/:id
// Busca un curso específico por su ID.
function getCourseById(req, res) {
  // req.params contiene los parámetros de la URL.
  // Por ejemplo, si la ruta es /api/courses/3, req.params.id será "3".
  //
  // IMPORTANTE: Los parámetros de URL siempre son strings.
  // Necesitamos convertirlos a número con parseInt().
  const id = parseInt(req.params.id);

  // Validación básica: si el ID no es un número válido, respondemos con error.
  if (isNaN(id)) {
    return res.status(400).json({
      error: "ID inválido. Debe ser un número.",
    });
  }

  const course = courseService.getCourseById(id);

  // Si el curso no existe, devolvemos un 404 (Not Found).
  if (!course) {
    return res.status(404).json({
      error: `No se encontró un curso con el ID ${id}.`,
    });
  }

  res.json(course);
}

export { getCourses, getCourseById };
