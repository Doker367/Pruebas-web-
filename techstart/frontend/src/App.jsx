// ============================================================
// COMPONENTE RAÍZ: App.jsx
// ============================================================
//
// Este es el componente principal de toda la aplicación.
// Se encarga de:
//
// 1. Definir las RUTAS (qué página se muestra en cada URL).
// 2. Usar un LAYOUT que envuelve todas las páginas (Navbar + Footer).
//
// REACT ROUTER:
// - <Routes> contiene todas las definiciones de rutas.
// - <Route> mapea una URL (path) a un componente (element).
// - La prop "element" recibe el componente React que se renderizará.
// - "*" es un comodín que captura cualquier ruta no definida (404).
//
// LAYOUT:
// - <MainLayout> envuelve las páginas con Navbar y Footer.
// - <Outlet /> dentro de MainLayout renderiza la página hija.
// ============================================================

import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import About from "./pages/About.jsx";

function App() {
  return (
    <Routes>
      {/* MainLayout envuelve todas las páginas hijas con <Outlet /> */}
      <Route path="/" element={<MainLayout />}>
        {/* Ruta raíz: muestra la página de inicio */}
        <Route index element={<Home />} />

        {/* Ruta /cursos: lista todos los cursos */}
        <Route path="cursos" element={<Courses />} />

        {/* Ruta dinámica :id captura cualquier valor en la URL */}
        {/* Ejemplo: /cursos/3 → id = "3" */}
        <Route path="cursos/:id" element={<CourseDetail />} />

        {/* Ruta /acerca: página informativa */}
        <Route path="acerca" element={<About />} />

        {/* Ruta comodín: cualquier URL no definida muestra 404 */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center py-32">
              <h1 className="text-6xl font-bold text-gray-300">404</h1>
              <p className="mt-4 text-xl text-gray-500">
                Página no encontrada
              </p>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
