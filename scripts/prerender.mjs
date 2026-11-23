import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const outputPath = new URL('../dist/index.html', import.meta.url);
const rootPlaceholder = '<div id="root"></div>';
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});

try {
  const { default: App } = await vite.ssrLoadModule('/App.jsx');
  const html = await readFile(outputPath, 'utf8');

  if (!html.includes(rootPlaceholder)) {
    throw new Error('Não foi possível localizar o contêiner #root no HTML compilado.');
  }

  const renderedApp = renderToString(createElement(App));
  const prerenderedHtml = html.replace(rootPlaceholder, `<div id="root">${renderedApp}</div>`);
  await writeFile(outputPath, prerenderedHtml);
  console.log('Conteúdo React pré-renderizado em dist/index.html.');
} finally {
  await vite.close();
}
