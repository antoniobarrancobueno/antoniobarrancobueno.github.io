import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub account sites are served at /; project sites use /repository/.
export function pagesBase(repository = '') {
  const [owner, name] = repository.toLowerCase().split('/');
  return owner && name && name !== `${owner}.github.io` ? `/${repository.split('/')[1]}/` : '/';
}

export default defineConfig({
  base: process.env.PAGES_BASE || pagesBase(process.env.GITHUB_REPOSITORY),
  plugins: [react()],
});
