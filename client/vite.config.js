// import path from "path";
// // import tailwindcss from "@tailwindcss/vite";
// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';3

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
// });

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; 
import tailwindcss from '@tailwindcss/vite'; // 1. Import it

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. Add it here
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
