import { build } from 'vite';
await build({ publicDir: false, build: { ssr: 'scripts/render.jsx', outDir: '.seo-build' } });
