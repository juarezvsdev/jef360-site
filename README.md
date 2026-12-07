# JEF 360 — Portal Oficial (GitHub Pages)

Este diretório contém exclusivamente o portal institucional e os documentos legais públicos do **JEF 360** (para publicação em repositório público independente `jef360-site`, separado do código-fonte privado da extensão).

## Estrutura
- `index.html` — Apresentação da extensão, gratuidade permanente e prévia com dados fictícios.
- `privacidade.html` — Política de Privacidade pública (LGPD, Sigilo Processual, Chrome Web Store Limited Use).
- `termos.html` — Termos de Utilização Gratuita.
- `modulos.html` — Módulos do sistema.
- `seguranca.html` — Práticas de segurança da informação.
- `changelog.html` — Histórico de versões.
- `suporte.html` — Suporte e perguntas frequentes.
- `404.html` — Página de erro 404 personalizada.
- `config.js` — Configurações centralizadas (preencher campos `[PREENCHER]`).
- `sitemap.xml` / `robots.txt` — Indexação SEO.
- `.github/workflows/deploy-pages.yml` — Validação de links e deploy automático no GitHub Pages.

## Como publicar no GitHub Pages
1. Crie um repositório público no GitHub chamado **`jef360-site`**.
2. Copie **apenas o conteúdo desta pasta `jef360-site/`** para a raiz do novo repositório (sem incluir `src/`, `rules/`, `.output/` ou código da extensão).
3. Edite `config.js` substituindo os campos `[PREENCHER: ...]` com a URL real do GitHub Pages (`https://<usuario>.github.io/jef360-site/`), titularidade formal e, após aprovação, a URL da Chrome Web Store.
4. Atualize as URLs em `sitemap.xml` e `robots.txt` para o domínio final HTTPS do GitHub Pages.
5. Faça `git push` para a branch `main`.
6. No GitHub, acesse **Settings → Pages → Source** e selecione **GitHub Actions**.
7. Após o workflow concluir, a Política de Privacidade estará acessível publicamente sem autenticação em:
   `https://<usuario>.github.io/jef360-site/privacidade.html`
