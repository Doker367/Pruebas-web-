// ============================================================
// COMPONENTE: ErrorMessage
// ============================================================
//
// Componente que se muestra cuando ocurre un error
// al cargar datos desde la API.
//
// PROPS:
//   - message: texto del error a mostrar.
//   - onRetry: función opcional para reintentar la petición.
//
// Mostrar errores de forma clara al usuario es fundamental
// para una buena experiencia de usuario (UX).
// Nunca debes dejar que los errores ocurran en silencio.
// ============================================================

function ErrorMessage({
  message = "Ocurrió un error inesperado",
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Ícono de advertencia */}
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
        <svg
          className="h-8 w-8 text-red-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <p className="mt-4 text-center text-gray-600">{message}</p>

      {/* Botón de reintentar: solo se muestra si se pasa onRetry */}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
