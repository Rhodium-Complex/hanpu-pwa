import { cp, mkdir, rm, writeFile } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/client', { recursive: true });
for (const file of ['index.html', 'app.js', 'styles.css', 'sw.js', 'manifest.webmanifest', 'og.png']) {
  await cp(file, `dist/client/${file}`);
}
await cp('icons', 'dist/client/icons', { recursive: true });
await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/index.js', `export default { async fetch(request, env) { return env.ASSETS.fetch(request); } };\n`);
  