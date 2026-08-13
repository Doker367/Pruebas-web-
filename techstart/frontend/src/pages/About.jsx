// ============================================================
// PÁGINA: About (Acerca de)
// ============================================================
//
// Página informativa que explica qué es TechStart
// y qué tecnologías utiliza.
//
// Esta página es completamente estática.
// No hace peticiones al backend.
// ============================================================

import SectionTitle from "../components/SectionTitle.jsx";

function About() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          title="Acerca de TechStart"
          subtitle="Un proyecto educativo para aprender desarrollo web moderno."
        />

        <div className="mt-12 space-y-12">
          {/* Sección 1: Qué es */}
          <section className="rounded-xl border border-gray-100 bg-white p-8">
            <h2 className="text-xl font-semibold text-gray-900">
              ¿Qué es TechStart?
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              TechStart es una pequeña plataforma educativa construida como
              proyecto de aprendizaje. Su objetivo es enseñar cómo se
              estructura una aplicación web moderna, desde el frontend con React
              hasta el backend con Node.js y Express.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              El código está especialmente comentado y organizado para que
              cualquier persona que esté comenzando en el desarrollo web pueda
              estudiarlo, entenderlo y expandirlo.
            </p>
          </section>

          {/* Sección 2: Tecnologías */}
          <section className="rounded-xl border border-gray-100 bg-white p-8">
            <h2 className="text-xl font-semibold text-gray-900">
              Tecnologías utilizadas
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold text-primary-600">Frontend</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>• React — Biblioteca para interfaces de usuario</li>
                  <li>• Vite — Bundler rápido para desarrollo</li>
                  <li>• Tailwind CSS — Framework CSS utility-first</li>
                  <li>• React Router — Enrutamiento del lado del cliente</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-primary-600">Backend</h3>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li>• Node.js — Runtime de JavaScript</li>
                  <li>• Express — Framework para APIs REST</li>
                  <li>• CORS — Comunicación entre frontend y backend</li>
                  <li>• dotenv — Variables de entorno</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Sección 3: Arquitectura */}
          <section className="rounded-xl border border-gray-100 bg-white p-8">
            <h2 className="text-xl font-semibold text-gray-900">
              Arquitectura del proyecto
            </h2>
            <p className="mt-4 text-sm text-gray-600">
              La aplicación sigue una arquitectura separada:
            </p>
            <div className="mt-6 rounded-lg bg-gray-50 p-6 font-mono text-sm text-gray-700">
              <p>Frontend (React)</p>
              <p className="ml-4">↓</p>
              <p className="ml-4">Service (courseService.js)</p>
              <p className="ml-8">↓</p>
              <p className="ml-8">fetch() → HTTP Request</p>
              <p className="ml-12">↓</p>
              <p className="ml-12">Express Server</p>
              <p className="ml-16">↓</p>
              <p className="ml-16">Route → Controller → Service → Data</p>
              <p className="ml-20">↓</p>
              <p className="ml-20">JSON Response</p>
              <p className="ml-16">↓</p>
              <p className="ml-16">React recibe los datos</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default About;
