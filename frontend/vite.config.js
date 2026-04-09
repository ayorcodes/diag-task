import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/profiles': 'http://localhost:3008',
      '/bookings': 'http://localhost:3008',
    },
  },
});
