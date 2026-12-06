// Generador TypeScript de la animación Chispa Catch para el perfil
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderChispaCatchAnimation } from './render.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const svg = renderChispaCatchAnimation();

const outPath = path.join(__dirname, '..', '2048-terminal.svg');
fs.writeFileSync(outPath, svg, 'utf8');

console.log('[TS] Generado 2048-terminal.svg — escena animada de Chispa Catch.');
