# Marcos Calgaro — Psicologia Clínica

Site institucional de psicologia clínica em React + Vite, com conteúdo em português e identidade visual acolhedora. A paleta usa `#CFC2B2` (areia), `#59372A` (marrom) e `#FFFDF8` (off-white).

## Rodar localmente

```bash
npm ci
npm run dev
```

Depois, abra o endereço indicado pelo Vite. Para validar a versão de produção:

```bash
npm run build
npm run preview
```

O build gera o bundle do Vite e pré-renderiza o componente React em `dist/index.html`. Assim, o conteúdo principal fica disponível no HTML inicial para buscadores e ferramentas de compartilhamento; no navegador, o React hidrata esse conteúdo para manter as interações.

## Estrutura

- `App.jsx`: conteúdo, navegação, FAQ, formulário e links de contato.
- `main.jsx`: hidratação do HTML pré-renderizado e inicialização em desenvolvimento.
- `styles.css`: identidade visual, componentes e responsividade.
- `index.html`: metadados, canonical, Open Graph, Twitter Cards, JSON-LD e preload da foto principal.
- `scripts/prerender.mjs`: pré-renderização do React para o HTML de produção.
- `public/robots.txt` e `public/sitemap.xml`: instruções de rastreamento e sitemap.
- `public/brain-mark.png`: ilustração usada na identidade visual.
- `public/profile-marcos.webp`: foto otimizada servida aos navegadores compatíveis.
- `public/profile-marcos-optimized.jpg`: fallback e imagem de compartilhamento social.
- `app.config.ts`: configuração adicional da aplicação.

O formulário de contato monta uma mensagem e abre o WhatsApp. A localização presencial aponta para o endereço no Google Maps. Antes de futuras atualizações, confirme telefone, e-mail, Instagram, endereço, formações e textos profissionais.

O deploy é feito pelo GitHub Actions na branch `main`, com publicação no GitHub Pages e domínio personalizado `psicologomarcosc.com`. `node_modules/` e `dist/` não devem ser versionados.
