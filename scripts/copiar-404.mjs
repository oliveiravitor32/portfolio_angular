// copia a página 404 pré-renderizada para 404.html, que a Vercel serve com status 404
import { copyFileSync } from 'node:fs';

const dist = 'dist/portfolio/browser';
copyFileSync(`${dist}/404/index.html`, `${dist}/404.html`);
