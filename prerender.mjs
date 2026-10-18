// Junta o HTML pré-renderizado com o index.html do build do cliente.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssr = path.resolve('dist-ssr');
const entrada = fs.readdirSync(ssr).find(f => /^entry-server\.(m?js)$/.test(f));
const { render } = await import(pathToFileURL(path.join(ssr, entrada)).href);

const html = await render();
const indexPath = path.join(dist, 'index.html');
const index = fs.readFileSync(indexPath, 'utf8');
if (!index.includes('<div id="app"></div>')) throw new Error('marcador #app não encontrado no index.html');
fs.writeFileSync(indexPath, index.replace('<div id="app"></div>', () => `<div id="app">${html}</div>`));
fs.rmSync(ssr, { recursive: true, force: true });
console.log('pré-renderizado:', (html.length / 1024).toFixed(1) + 'kb de HTML');
