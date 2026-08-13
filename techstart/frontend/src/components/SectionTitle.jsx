// ============================================================
// COMPONENTE: SectionTitle
// ============================================================
//
// Componente reutilizable para títulos de sección.
// Mantiene la consistencia visual en toda la aplicación.
//
// PROPS:
//   - title: título principal
//   - subtitle: texto descriptivo debajo del título (opcional)
//   - center: si es true, centra el texto (por defecto true)
//
// El operador || proporciona valores por defecto.
// Si subtitle no se pasa, no se renderiza.
// ============================================================

function SectionTitle({ title, subtitle, center = true }) {
  return (
    <div className={center ? "text-center" : ""}>
      <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-gray-500">{subtitle}</p>
      )}
    </div>
  );
}

export default SectionTitle;
