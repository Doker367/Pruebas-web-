// ============================================================
// LAYOUT: MainLayout
// ============================================================
//
// Un Layout es un componente que envuelve a otras páginas
// y les proporciona una estructura común.
//
// En este caso, MainLayout renderiza:
//   1. Navbar (parte superior)
//   2. <Outlet /> (aquí se renderiza la página actual)
//   3. Footer (parte inferior)
//
// <Outlet /> es un componente de React Router que actúa
// como "hueco" donde se inserta el contenido de cada página.
//
// Esto evita que tengamos que repetir Navbar y Footer
// en cada página individual.
// ============================================================

import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* flex-1 hace que el contenido principal crezca
          para empujar el footer hacia abajo cuando el
          contenido es poco */}
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
