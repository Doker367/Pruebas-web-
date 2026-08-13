// ============================================================
// COMPONENTE: Navbar
// ============================================================
//
// La barra de navegación superior de la aplicación.
//
// CONCEPTOS ENSEÑADOS:
//   - NavLink: como Link, pero con estilos especiales cuando
//     la ruta coincide con la URL actual (isActive).
//   - useState: para controlar si el menú móvil está abierto.
//   - Diseño responsive: menú hamburguesa en móvil.
//
// Tailwind classes explicadas:
//   - fixed: posición fija en la pantalla (no se mueve al hacer scroll).
//   - z-50: asegura que el navbar esté por encima de todo el contenido.
//   - backdrop-blur: efecto de desenfoque en el fondo.
// ============================================================

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  // Estado para controlar si el menú móvil está abierto o cerrado.
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Función para alternar el menú móvil.
  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Función que genera las clases CSS para cada enlace.
  // NavLink nos da "isActive" que es true cuando la URL coincide.
  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? "text-primary-600"
        : "text-gray-600 hover:text-primary-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        {/* Logo: Link navega sin recargar la página */}
        <Link to="/" className="text-xl font-bold text-gray-900">
          Tech<span className="text-primary-600">Start</span>
        </Link>

        {/* Menú de escritorio: visible solo en pantallas medianas y grandes */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>
          <NavLink to="/cursos" className={linkClass}>
            Cursos
          </NavLink>
          <NavLink to="/acerca" className={linkClass}>
            Acerca de
          </NavLink>
        </div>

        {/* Botón hamburguesa: visible solo en pantallas pequeñas */}
        <button
          onClick={toggleMenu}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span className="h-0.5 w-6 bg-gray-600 transition-all" />
          <span className="h-0.5 w-6 bg-gray-600 transition-all" />
          <span className="h-0.5 w-6 bg-gray-600 transition-all" />
        </button>
      </div>

      {/* Menú móvil: se muestra/oculta según el estado isMenuOpen */}
      {isMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <NavLink
              to="/"
              end
              className={linkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </NavLink>
            <NavLink
              to="/cursos"
              className={linkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Cursos
            </NavLink>
            <NavLink
              to="/acerca"
              className={linkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Acerca de
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
