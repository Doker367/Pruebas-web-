// ============================================================
// PÁGINA: Courses (Cursos)
// ============================================================
//
// Esta página obtiene los cursos desde el backend
// y los muestra en una grilla de tarjetas.
//
// CONCEPTOS ENSEÑADOS:
//   - useEffect para cargar datos al montar el componente.
//   - Manejo de estados: loading, error, success.
//   - Comunicación frontend → service → API → backend.
//   - Renderizado de listas con .map().
//   - Uso del hook personalizado useFetch.
//
// FLUJO COMPLETO:
//   1. El componente se monta.
//   2. useEffect se ejecuta.
//   3. courseService.getCourses() hace un fetch al backend.
//   4. Express recibe la petición en GET /api/courses.
//   5. El controller llama al service.
//   6. El service devuelve los datos.
//   7. Express responde con JSON.
//   8. El componente actualiza su estado con los datos.
//   9. React re-renderiza mostrando los cursos.
// ============================================================

import { useCallback } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import CourseCard from "../components/CourseCard.jsx";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import useFetch from "../hooks/useFetch.js";
import { getCourses } from "../services/courseService.js";

function Courses() {
  // useCallback memoriza la función para que useFetch
  // no se ejecute en cada render.
  // La función solo cambia si sus dependencias cambian (ninguna en este caso).
  const fetchCourses = useCallback(() => getCourses(), []);

  // useFetch encapsula toda la lógica de carga y error.
  const { data: courses, loading, error } = useFetch(fetchCourses);

  // Estado de carga: mostramos el spinner.
  if (loading) {
    return <Loading message="Cargando cursos..." />;
  }

  // Estado de error: mostramos el mensaje de error con opción de reintentar.
  if (error) {
    return (
      <div className="px-4 py-16">
        <ErrorMessage
          message={error}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Nuestros Cursos"
          subtitle="Explora los cursos disponibles y comienza a aprender a tu ritmo."
        />

        {/* Renderizado de lista:
            .map() transforma cada curso en un componente CourseCard.
            La prop "key" es obligatoria cuando renderizamos listas.
            React la usa para identificar qué elementos cambiaron. */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses?.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Estado vacío: si no hay cursos, mostramos un mensaje. */}
        {courses?.length === 0 && (
          <p className="mt-12 text-center text-gray-500">
            No hay cursos disponibles en este momento.
          </p>
        )}
      </div>
    </div>
  );
}

export default Courses;
