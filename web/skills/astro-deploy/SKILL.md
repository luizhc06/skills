---
name: astro-deploy
description: Use when publishing an Astro site to Cloudflare Workers or Pages, or uploading an Astro static build to shared PHP hosting (cPanel, Apache, LiteSpeed) over SSH, SFTP or FTP, or when routes 404, assets fail or the deploy shows an old version.
---

# Publicar site Astro

Primeiro descubra o modo de saída: `output` em `astro.config.mjs`. Sem `output`
(ou `'static'`), o build é HTML puro em `dist/` e serve em qualquer lugar.
Com `'server'` precisa de adaptador e só roda onde o adaptador roda.

## Cloudflare Workers (assets estáticos)

```jsonc
// wrangler.jsonc
{
  "name": "meu-site",
  "compatibility_date": "2026-01-01",
  "assets": { "directory": "./dist", "not_found_handling": "404-page" }
}
```

```bash
npm run build && npx wrangler deploy
```

SSR usa `@astrojs/cloudflare`. Funções em `functions/` são do **Pages**, não do
Workers: confira qual dos dois o projeto usa antes de mexer. Para detalhes de
wrangler, use a skill `cloudflare:wrangler` se estiver instalada.

## Cloudflare Pages

```bash
npm run build && npx wrangler pages deploy dist --project-name meu-site
```

Ou GitHub Actions com `cloudflare/wrangler-action`. Os secrets
(`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) quem cadastra é o dono.

## Hospedagem PHP compartilhada (Apache/LiteSpeed)

Só funciona com build estático. Suba o **conteúdo** de `dist/` para a raiz
pública (`public_html/` ou a pasta do domínio), não a pasta `dist` em si.

```bash
npm run build
rsync -avz --delete dist/ usuario@host:public_html/   # se tiver SSH
# sem rsync: scp -r dist/* ou SFTP no cliente gráfico
```

`.htaccess` útil (coloque em `public/` para ir junto no build):

```apache
ErrorDocument 404 /404.html
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
</IfModule>
<FilesMatch "\.html$">
  Header set Cache-Control "no-cache"
</FilesMatch>
```

`--delete` apaga no servidor o que não está em `dist/`: confira o destino antes
(e-mail, `.well-known`, outro app podem morar ali).

## Erros comuns

| Sintoma | Causa | Correção |
|---------|-------|----------|
| `/pagina` dá 404, `/pagina/` funciona | `trailingSlash`/`build.format` | alinhe `trailingSlash` com o host; `build.format: 'directory'` gera `pagina/index.html` |
| CSS/JS 404 depois de subir | subiu a pasta `dist` e não o conteúdo, ou `base` errado | conteúdo de `dist/` na raiz; `base` só se for subpasta |
| Versão antiga aparece | cache do CDN ou do HTML | `no-cache` no HTML; purge no Cloudflare |
| `wrangler deploy` reclama de `functions/` | projeto é Pages | use `wrangler pages deploy` |

## Checagem final

Abra a URL publicada, uma rota interna, a página 404 e confira o console sem
erro. Nunca coloque usuário, senha ou token no repositório.
