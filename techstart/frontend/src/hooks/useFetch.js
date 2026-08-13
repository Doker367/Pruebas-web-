// ============================================================
// HOOK: useFetch
// ============================================================
//
// Un Custom Hook es una función de React que permite
// reutilizar lógica con estado entre múltiples componentes.
//
// Este hook encapsula el patrón más común en aplicaciones web:
//   1. Mostrar "Cargando..." mientras se obtienen datos.
//   2. Mostrar los datos cuando llegan.
//   3. Mostrar un error si algo falla.
//
// REGLAS DE LOS HOOKS:
//   - Su nombre debe empezar con "use" (useFetch, useAuth, etc.).
//   - Solo pueden usarse dentro de componentes React.
//   - No pueden llamarse condicionalmente (dentro de if/for).
//
// USO:
//   const { data, loading, error } = useFetch(() => getCourses());
//
// Este hook reemplaza el patrón repetitivo de:
//   - useState para data, loading, error
//   - useEffect para llamar a la API
//   - Manejo de errores
// ============================================================

import { useState, useEffect } from "react";

function useFetch(fetchFunction) {
  // data: almacena la respuesta de la API (cursos, curso, etc.)
  const [data, setData] = useState(null);

  // loading: indica si la petición está en curso.
  const [loading, setLoading] = useState(true);

  // error: almacena el mensaje de error si la petición falla.
  const [error, setError] = useState(null);

  useEffect(() => {
    // Definimos una función async dentro del useEffect.
    // Esto es necesario porque useEffect no puede ser async directamente.

    let isMounted = true;

    async function fetchData() {
      try {
        // Reiniciamos los estados antes de cada petición.
        setLoading(true);
        setError(null);

        // Ejecutamos la función que hace el fetch.
        const result = await fetchFunction();

        // Solo actualizamos el estado si el componente sigue montado.
        // Esto evita el error "Can't perform a React state update
        // on an unmounted component".
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Ocurrió un error inesperado");
        }
      } finally {
        // finally se ejecuta siempre, tanto si hubo éxito como si hubo error.
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    // Cleanup function: se ejecuta cuando el componente se desmonta.
    // Evita actualizar el estado de un componente que ya no existe.
    return () => {
      isMounted = false;
    };
  }, [fetchFunction]); // El efecto se re-ejecuta si fetchFunction cambia.

  return { data, loading, error };
}

export default useFetch;
