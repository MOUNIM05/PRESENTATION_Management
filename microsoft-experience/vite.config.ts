import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Rollup separe World via son import dynamique. Forcer un groupe Three.js
  // absorberait les dependances partagees et ferait precharger la 3D avec React.
});
