// ============================================================
// PÁGINA: Home (Inicio)
// ============================================================
//
// Esta es la página principal de TechStart.
// Muestra una visión general de la plataforma.
//
// CONCEPTOS ENSEÑADOS:
//   - Estructura de una página con múltiples secciones.
//   - Uso de componentes reutilizables.
//   - Link para navegación interna.
//   - Clases de Tailwind para diseño responsive.
//
// NOTA: Esta página NO hace peticiones al backend.
// Muestra contenido estático y enlaces a las demás páginas.
// ============================================================

import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle.jsx";


function Home() {
  return (
    <div>
      {/* ========================================================
          HERO: Sección principal que el usuario ve primero.
          Debe captar la atención y comunicar la propuesta de valor.
          ======================================================== */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-700">
            Plataforma educativa
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Aprende tecnología{" "}
            <span className="text-primary-600">desde cero</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
            TechStart es tu punto de partida para entender cómo funcionan las
            aplicaciones web modernas. Cursos claros, estructurados y fáciles de
            seguir.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/cursos"
              className="rounded-lg bg-primary-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-700"
            >
              Ver cursos
            </Link>
            <Link
              to="/acerca"
              className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Saber más
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          DESCRIPCIÓN: Breve explicación de qué es TechStart.
          ======================================================== */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="¿Qué es TechStart?"
            subtitle="Una plataforma diseñada para quienes quieren entender cómo se construyen las aplicaciones web."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Contenido claro",
                description:
                  "Explicaciones sencillas, sin tecnicismos innecesarios. Aprende a tu ritmo.",
                icon: "📚",
              },
              {
                title: "Proyecto real",
                description:
                  "Cada curso está construido como un proyecto real con tecnologías modernas.",
                icon: "🛠️",
              },
              {
                title: "De cero a avanzado",
                description:
                  "No necesitas experiencia previa. Comenzamos desde lo más básico.",
                icon: "🚀",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-100 bg-white p-6"
              >
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          
        </div>
      </section>

      {/* ========================================================
          CURSOS DESTACADOS: Invitación a ver los cursos.
          ======================================================== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-6xl text-center">
          <SectionTitle
            title="Comienza a aprender hoy"
            subtitle="Explora nuestros cursos y da el primer paso en tu camino en el mundo de la tecnología."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Desarrollo Web",
                description: "HTML, CSS, JavaScript y más.",
                color: "bg-blue-50 text-blue-700",
              },
              {
                title: "Frontend Moderno",
                description: "React, Tailwind, componentes.",
                color: "bg-purple-50 text-purple-700",
              },
              {
                title: "Backend con Node.js",
                description: "APIs, Express, servidores.",
                color: "bg-green-50 text-green-700",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`rounded-xl p-6 ${item.color}`}
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm opacity-80">{item.description}</p>
              </div>
            ))}
          </div>

          <Link
            to="/cursos"
            className="mt-10 inline-block rounded-lg bg-primary-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            Explorar todos los cursos →
          </Link>
        </div>
      </section>

      {/* ========================================================
          CARACTERÍSTICAS: Por qué elegir TechStart.
          ======================================================== */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="¿Por qué TechStart?"
            subtitle="Diseñado para que realmente entiendas, no solo memorices."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {[
              {
                title: "Código comentado",
                description:
                  "Cada archivo incluye explicaciones que te ayudan a entender por qué existe cada línea de código.",
              },
              {
                title: "Arquitectura real",
                description:
                  "Aprende a estructurar un proyecto como lo harías en un trabajo real.",
              },
              {
                title: "Tecnologías modernas",
                description:
                  "React, Node.js, Express, Tailwind CSS. Las herramientas más utilizadas en la industria.",
              },
              {
                title: "Fácil de extender",
                description:
                  "El proyecto está diseñado para que puedas agregar nuevas funcionalidades por tu cuenta.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-xl border border-gray-100 bg-white p-6"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-600">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          CALL TO ACTION: Invitación final.
          ======================================================== */}
      <section className="bg-primary-600 px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white">
            ¿Listo para empezar?
          </h2>
          <p className="mt-4 text-primary-100">
            Explora nuestros cursos y comienza tu camino en el desarrollo web.
          </p>
          <Link
            to="/cursos"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 text-sm font-medium text-primary-700 transition-colors hover:bg-gray-100"
          >
            Ver cursos disponibles
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
