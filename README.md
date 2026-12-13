# Site Institucional — Psicóloga Michele Carvalho

Site institucional estático para divulgação do atendimento psicológico online para mulheres adultas, com contato direto via WhatsApp.

- **Domínio oficial:** [psicologamichelecarvalho.com.br](https://psicologamichelecarvalho.com.br)
- **Preview (Cloudflare Pages):** [site-externo-psi.pages.dev](https://site-externo-psi.pages.dev)
- **Stack:** HTML5, CSS3 e JavaScript Vanilla (zero backend, zero banco de dados)

---

## Estrutura do Repositório

```text
site-externo-psi/
├── .github/workflows/ci.yml   # Validação automática (gitleaks, JS, arquivos e trava de produção)
├── docs/                      # Documentação interna (não publicada)
└── public/                    # Arquivos publicados na Cloudflare Pages
    ├── assets/michele.png
    ├── css/styles.css
    ├── js/config.js
    ├── js/main.js
    └── index.html
```

---

## Preview Local

Como o projeto é 100% estático e não exige etapa de build, basta abrir `public/index.html` diretamente no navegador.

---

## Arquitetura de Deploy e CI/CD

```text
Registro.br (psicologamichelecarvalho.com.br)
   │  DNS delegado para athena.ns.cloudflare.com / harvey.ns.cloudflare.com
   ▼
Cloudflare DNS + CDN (SSL automático)
   │
   ▼
Cloudflare Pages (projeto: site-externo-psi)
   ├── Branch `main` -> Produção (https://psicologamichelecarvalho.com.br)
   └── Branch `hmg`  -> Homologação / Preview
```

### Configuração na Cloudflare Pages
- **Repositório:** `henriquejoceli/site-externo-psi`
- **Production branch:** `main`
- **Framework preset:** `None`
- **Build command:** *(vazio)*
- **Build output directory:** `public`
- **Custom domains (produção):** `psicologamichelecarvalho.com.br` e `www.psicologamichelecarvalho.com.br`

### Esteira de Validação (GitHub Actions)
Todo push ou Pull Request para `hmg` ou `main` executa `.github/workflows/ci.yml`:
1. Varredura de segredos com `gitleaks`.
2. Verificação dos arquivos obrigatórios em `public/`.
3. Checagem de sintaxe JavaScript (`node --check`).
4. Trava de produção na `main`: bloqueia o merge/deploy caso exista `PLACEHOLDER`, `XXXXX` ou `isDraft: true`.
