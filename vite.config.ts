import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * `base` define o caminho público do site.
 *
 * - Padrão `./` (caminhos relativos): funciona em qualquer repositório do
 *   GitHub Pages, porque o site usa HashRouter (todas as rotas ficam após o `#`).
 * - O workflow de deploy define `BASE_PATH=/<nome-do-repositorio>/`
 *   automaticamente. Para publicar manualmente em outro caminho, rode:
 *   `BASE_PATH=/meu-repo/ npm run build`.
 */
const base = process.env.BASE_PATH || './';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
