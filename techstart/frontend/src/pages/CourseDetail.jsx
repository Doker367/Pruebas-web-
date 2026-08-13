// ============================================================
// PÁGINA: CourseDetail (Detalle del curso)
// ============================================================
//
// Esta página muestra la información completa de un curso.
//
// CONCEPTOS ENSEÑADOS:
//   - useParams: acceder a parámetros de URL dinámicos.
//   - useParams().id extrae el ID del curso de la URL.
//   - Petición a un endpoint específico: GET /api/courses/:id.
//   - Manejo de "curso no encontrado".
//
// EJEMPLO:
//   URL: /cursos/3
//   useParams() → { id: "3" }
//   Petición: GET /api/courses/3
// ============================================================

import { useParams, Link } from "react-router-dom";
import { useCallback } from "react";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import { getCourseById } from "../services/courseService.js";

function CourseDetail() {
  // useParams() devuelve un objeto con los parámetros de la URL.
  // Para la ruta /cursos/:id, useParams() devuelve { id: "valor" }.
  const { id } = useParams();

  // useCallback memoriza la función de fetch.
  // Es importante incluir [id] como dependencia para que
  // la función se actualice si el ID cambia.
  const fetchCourse = useCallback(() => getCourseById(id), [id]);

  const { data: course, loading, error } = useFetch(fetchCourse);

  if (loading) {
    return <Loading message="Cargando curso..." />;
  }

  if (error) {
    return (
      <div className="px-4 py-16">
        <ErrorMessage message={error} />
        <div className="mt-6 text-center">
          <Link
            to="/cursos"
            className="text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            ← Volver a cursos
          </Link>
        </div>
      </div>
    );
  }

  if (!course) {
    return null;
  }

  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        {/* Botón para volver atrás */}
        <Link
          to="/cursos"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary-600"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Volver a cursos
        </Link>

        {/* Imagen del curso */}
        <div className="overflow-hidden rounded-xl">
          <img
            src={course.image}
            alt={course.title}
            className="h-64 w-full object-cover sm:h-80"
          />
        </div>

        {/* Información del curso */}
        <div className="mt-8">
          {/* Categoría y nivel */}
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-700">
              {course.category}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
              {course.level}
            </span>
          </div>

          {/* Título */}
          <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            {course.title}
          </h1>

          {/* Duración */}
          <p className="mt-4 flex items-center gap-2 text-gray-500">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Duración: {course.duration}
          </p>

          {/* Descripción */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900">
              Descripción
            </h2>
            <p className="mt-3 leading-relaxed text-gray-600">
              {course.description}
            </p>
          </div>

          {/* Temas del curso */}
          {course.topics && course.topics.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900">
                Lo que aprenderás
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.topics.map((topic, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-700"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
