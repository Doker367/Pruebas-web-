// ============================================================
// MIDDLEWARE: notFound
// ============================================================
//
// Este middleware se ejecuta cuando el cliente intenta acceder
// a una ruta que no existe en nuestra API.
//
// Se registra DESPUÉS de todas las rutas en server.js.
// Si ninguna ruta coincidió con la petición, Express llega aquí.
// ============================================================

function notFound(req, res) {
  res.status(404).json({
    error: `La ruta ${req.method} ${req.originalUrl} no existe.`,
  });
}

export default notFound;
