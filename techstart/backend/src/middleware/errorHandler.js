// ============================================================
// MIDDLEWARE: errorHandler
// ============================================================
//
// Un middleware es una función que se ejecuta ANTES de que
// la petición llegue al controller (o después, en el caso
// del manejo de errores).
//
// Express distingue un middleware de error por tener
// 4 parámetros: (err, req, res, next).
//
// Este middleware captura cualquier error no controlado
// que ocurra en nuestras rutas y evita que el servidor se caiga.
// ============================================================

function errorHandler(err, req, res, next) {
  // Mostramos el error en la consola del servidor para depuración.
  console.error("Error no controlado:", err.message);

  // Devolvemos un error genérico al cliente.
  // En producción, NUNCA debemos enviar el stack trace
  // o detalles internos del error al frontend.
  res.status(500).json({
    error: "Error interno del servidor. Inténtalo más tarde.",
  });
}

export default errorHandler;
