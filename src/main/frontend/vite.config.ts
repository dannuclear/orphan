import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tsconfigPatchs from 'vite-tsconfig-paths'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPatchs()],
})
