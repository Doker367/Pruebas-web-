// ============================================================
// PUNTO DE ENTRADA DE LA APLICACIÓN REACT
// ============================================================
//
// Este es el primer archivo que se ejecuta en el frontend.
// React necesita un "punto de montaje" (un elemento del DOM)
// donde renderizará toda la aplicación.
//
// ReactDOM.createRoot() crea la raíz de la aplicación React.
// .render() dibuja el componente <App /> dentro del div#root.
//
// BrowserRouter envuelve toda la aplicación para habilitar
// la navegación entre páginas sin recargar el navegador.
// Esto se llama "enrutamiento del lado del cliente".
// ============================================================

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
