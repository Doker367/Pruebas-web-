// ============================================================
// COMPONENTE: CourseCard
// ============================================================
//
// Componente que muestra la información resumida de un curso
// en formato de tarjeta (card).
//
// PROPS:
//   - course: objeto con la información del curso.
//
// CONCEPTOS ENSEÑADOS:
//   - Props: el componente padre le pasa datos al hijo.
//   - Desestructuración: { course } extrae la prop directamente.
//   - Link: navega a la página de detalle sin recargar.
//   - Renderizado condicional: {course.level && ...}
//
// Este componente es "tonto" (dumb component):
//   - No tiene estado propio.
//   - No hace peticiones HTTP.
//   - Solo recibe datos y los muestra.
// ============================================================

import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <Link
      to={`/cursos/${course.id}`}
      className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
    >
      {/* Imagen del curso */}
      <div className="aspect-video overflow-hidden bg-gray-100">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Contenido de la tarjeta */}
      <div className="p-5">
        {/* Categoría y nivel */}
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
            {course.category}
          </span>
          <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
            {course.level}
          </span>
        </div>

        {/* Título del curso */}
        <h3 className="mt-3 text-lg font-semibold text-gray-900 group-hover:text-primary-600">
          {course.title}
        </h3>

        {/* Descripción (limitada a 2 líneas) */}
        <p className="mt-2 line-clamp-2 text-sm text-gray-500">
          {course.description}
        </p>

        {/* Duración */}
        <p className="mt-3 text-xs text-gray-400">
          Duración: {course.duration}
        </p>
      </div>
    </Link>
  );
}

export default CourseCard;
