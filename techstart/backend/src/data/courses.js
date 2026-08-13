// ============================================================
// DATOS SIMULADOS (MOCK DATA)
// ============================================================
//
// En una aplicación real, estos datos vendrían de una base de datos
// como MongoDB, PostgreSQL o MySQL.
//
// Por ahora, mantenemos los datos aquí para aprender los conceptos
// básicos sin la complejidad de conectar una base de datos.
//
// NOTA EDUCATIVA: Este archivo actúa como nuestra "base de datos"
// temporal. Cuando quieras migrar a una base de datos real,
// solo necesitarás modificar el service que lee estos datos.
// ============================================================

const courses = [
  {
    id: 1,
    title: "Introducción al Desarrollo Web",
    description:
      "Aprende los fundamentos de HTML, CSS y JavaScript. Este curso te dará las bases para crear tus primeras páginas web desde cero.",
    level: "Principiante",
    duration: "4 semanas",
    category: "Desarrollo Web",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800",
    topics: ["HTML5", "CSS3", "JavaScript básico", "Responsive design"],
  },
  {
    id: 2,
    title: "React desde Cero",
    description:
      "Domina React, la biblioteca más popular para crear interfaces de usuario. Aprenderás componentes, estado, props y más.",
    level: "Intermedio",
    duration: "6 semanas",
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    topics: ["Componentes", "Props", "useState", "useEffect", "React Router"],
  },
  {
    id: 3,
    title: "Node.js y Express",
    description:
      "Construye APIs REST robustas con Node.js y Express. Aprende a crear servidores, rutas y manejar peticiones HTTP.",
    level: "Intermedio",
    duration: "5 semanas",
    category: "Backend",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800",
    topics: ["Node.js", "Express", "REST API", "Middleware", "JSON"],
  },
  {
    id: 4,
    title: "Tailwind CSS Práctico",
    description:
      "Crea interfaces modernas y responsivas con Tailwind CSS. Aprende a diseñar sin escribir CSS personalizado.",
    level: "Principiante",
    duration: "3 semanas",
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800",
    topics: ["Utility-first", "Responsive", "Flexbox", "Grid", "Temas"],
  },
  {
    id: 5,
    title: "Git y GitHub para Developers",
    description:
      "Aprende el sistema de control de versiones más utilizado en la industria. Domina ramas, commits y colaboración.",
    level: "Principiante",
    duration: "2 semanas",
    category: "Herramientas",
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800",
    topics: ["Git", "GitHub", "Branches", "Merge", "Pull Requests"],
  },
  {
    id: 6,
    title: "Bases de Datos con SQL",
    description:
      "Entiende cómo funcionan las bases de datos relacionales. Aprende a consultar, insertar y gestionar datos con SQL.",
    level: "Intermedio",
    duration: "4 semanas",
    category: "Backend",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800",
    topics: ["SQL", "MySQL", "Consultas", "Tablas", "Relaciones"],
  },
];

export default courses;
