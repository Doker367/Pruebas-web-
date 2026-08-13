// ============================================================
// COMPONENTE: Footer
// ============================================================
//
// Pie de página de la aplicación.
// Componente simple que solo muestra información estática.
//
// Un componente no siempre necesita lógica compleja.
// A veces solo encapsula markup reutilizable.
// ============================================================

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Columna 1: Marca */}
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Tech<span className="text-primary-600">Start</span>
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Tu plataforma para aprender tecnología y desarrollo web desde
              cero.
            </p>
          </div>

          {/* Columna 2: Navegación */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Navegación</h4>
            <div className="mt-2 flex flex-col gap-2">
              <Link to="/" className="text-sm text-gray-500 hover:text-primary-600">
                Inicio
              </Link>
              <Link
                to="/cursos"
                className="text-sm text-gray-500 hover:text-primary-600"
              >
                Cursos
              </Link>
              <Link
                to="/acerca"
                className="text-sm text-gray-500 hover:text-primary-600"
              >
                Acerca de
              </Link>
            </div>
          </div>

          {/* Columna 3: Info */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Proyecto</h4>
            <p className="mt-2 text-sm text-gray-500">
              Este es un proyecto educativo construido con React, Node.js y
              Tailwind CSS.
            </p>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="mt-8 border-t border-gray-200 pt-6 text-center">
          <p className="text-xs text-gray-400">
            TechStart — Proyecto educativo
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
