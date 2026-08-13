// ============================================================
// SERVICE: courseService
// ============================================================
//
// El service es la capa encargada de interactuar con los datos.
//
// ¿Por qué separar la lógica de datos del controller?
//
// Imagina que hoy usamos datos en memoria, pero mañana queremos
// usar MongoDB. Si el controller lee los datos directamente,
// tendríamos que modificarlo completamente.
//
// Con un service separado, solo cambiamos esta archivo
// y el controller sigue funcionando igual.
//
// FLUJO:
//   Controller → Service → Datos (memoria / base de datos)
// ============================================================

import courses from "../data/courses.js";

// getAllCourses: Devuelve todos los cursos disponibles.
function getAllCourses() {
  return courses;
}

// getCourseById: Busca un curso por su ID.
// Si no lo encuentra, devuelve null.
function getCourseById(id) {
  // .find() recorre el array y devuelve el primer elemento
  // que cumpla la condición. Si no encuentra ninguno, devuelve undefined.
  const course = courses.find((course) => course.id === id);

  // Convertimos undefined a null para manejarlo de forma más clara.
  return course || null;
}

export { getAllCourses, getCourseById };
