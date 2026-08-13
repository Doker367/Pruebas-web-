// ============================================================
// SERVICIO: courseService
// ============================================================
//
// Este archivo centraliza TODAS las peticiones HTTP
// relacionadas con los cursos.
//
// ¿POR QUÉ USAR UN SERVICE?
//
// Sin service:
//   Componente → fetch("http://localhost:3000/api/courses")
//
// Con service:
//   Componente → courseService.getCourses() → fetch(...)
//
// Ventajas:
//   1. Si la URL de la API cambia, solo modificamos este archivo.
//   2. Los componentes no necesitan saber cómo se hace la petición.
//   3. Podemos reutilizar la misma función en múltiples componentes.
//   4. Centralizamos el manejo de errores.
//
// FLUJO COMPLETO:
//   Componente → Service → fetch() → Express → Controller → Service → Datos
//
// IMPORTANTE:
// - import.meta.env.VITE_API_URL lee la variable de entorno del frontend.
// - Solo las variables que empiezan con VITE_ son accesibles en el frontend.
// ============================================================

// Leemos la URL base de la API desde las variables de entorno.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// getCourses: Obtiene la lista completa de cursos.
async function getCourses() {
  // fetch() es la API nativa del navegador para hacer peticiones HTTP.
  // Devuelve una promesa que se resuelve con la respuesta.
  const response = await fetch(`${API_URL}/api/courses`);

  // fetch() NO lanza error si el servidor responde con un código
  // de error (como 404 o 500). Solo lanza error si hay un problema
  // de red. Por eso verificamos response.ok manualmente.
  if (!response.ok) {
    throw new Error(`Error al obtener los cursos: ${response.status}`);
  }

  // .json() parsea el body de la respuesta como JSON.
  // También devuelve una promesa.
  return response.json();
}

// getCourseById: Obtiene un curso específico por su ID.
async function getCourseById(id) {
  const response = await fetch(`${API_URL}/api/courses/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Curso no encontrado");
    }
    throw new Error(`Error al obtener el curso: ${response.status}`);
  }

  return response.json();
}

export { getCourses, getCourseById };
