// Genera los recursos locales del frontend (sin CDN):
//  - public/vendor/fonts/poppins-*.woff2  (Poppins 300–700, latin)
//  - public/vendor/iconos.css             (sólo los íconos Tabler que usa index.html)
//
// Se ejecuta con `npm run build:assets` cada vez que se agrega un ícono nuevo
// (cualquier clase `ti-<nombre>` en public/index.html).
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const vendor = path.join(raiz, 'public', 'vendor');
const fuentes = path.join(vendor, 'fonts');
fs.mkdirSync(fuentes, { recursive: true });

// ── Poppins ──
const origenFuentes = path.join(raiz, 'node_modules', '@fontsource', 'poppins', 'files');
for (const peso of [300, 400, 500, 600, 700]) {
  const archivo = `poppins-latin-${peso}-normal.woff2`;
  fs.copyFileSync(path.join(origenFuentes, archivo), path.join(fuentes, archivo));
}

// ── Íconos Tabler (outline) como máscaras CSS ──
const html = fs.readFileSync(path.join(raiz, 'public', 'index.html'), 'utf8');
const nombres = [...new Set([...html.matchAll(/\bti-([a-z0-9-]+)/g)].map((m) => m[1]))].sort();
const origenIconos = path.join(raiz, 'node_modules', '@tabler', 'icons', 'icons', 'outline');

const faltantes = [];
const reglas = nombres.map((nombre) => {
  const archivo = path.join(origenIconos, `${nombre}.svg`);
  if (!fs.existsSync(archivo)) {
    faltantes.push(nombre);
    return null;
  }
  const svg = fs
    .readFileSync(archivo, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .replace(/currentColor/g, '#000')
    .trim();
  return `.ti-${nombre}{--ti:url("data:image/svg+xml,${encodeURIComponent(svg)}")}`;
});

if (faltantes.length) {
  console.error(`Íconos inexistentes en Tabler: ${faltantes.join(', ')}`);
  process.exit(1);
}

const css = `/* Generado por scripts/build-assets.js — no editar a mano. Tabler Icons (MIT). */
.ti{display:inline-block;width:1em;height:1em;flex-shrink:0;vertical-align:-0.125em;background-color:currentColor;-webkit-mask:var(--ti) center/contain no-repeat;mask:var(--ti) center/contain no-repeat}
${reglas.join('\n')}
`;
fs.writeFileSync(path.join(vendor, 'iconos.css'), css);
console.log(`Poppins copiada y ${nombres.length} íconos generados en public/vendor/iconos.css`);
