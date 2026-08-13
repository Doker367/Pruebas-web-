import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuración de Vite para el frontend de TechStart.
// Vite es un bundler rápido que reemplaza a Webpack.
// Nos permite desarrollar con Hot Module Replacement (HMR),
// lo que significa que los cambios se reflejan al instante.
export default defineConfig({
  plugins: [react()],
  server: {
    // Puerto donde se ejecutará el frontend en desarrollo.
    port: 5173,
  },
});
