// ============================================================
// COMPONENTE: Loading
// ============================================================
//
// Componente que se muestra mientras se cargan los datos.
//
// Tener un componente dedicado al estado de carga:
//   1. Mantiene la consistencia visual en toda la app.
//   2. Los componentes no necesitan implementar su propio spinner.
//   3. Si quieres cambiar el diseño de carga, solo modificas este archivo.
// ============================================================

function Loading({ message = "Cargando..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Animación de spinner usando Tailwind */}
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-primary-600" />

      <p className="mt-4 text-sm text-gray-500">{message}</p>
    </div>
  );
}

export default Loading;
