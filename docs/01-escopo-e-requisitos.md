# 01 — Escopo, Requisitos e Arquitetura do Site Externo

> **Projeto:** Site Externo Institucional (Psicologia Clínica Online)  
> **Repositório:** `henriquejoceli/site-externo-psi` (independente do Sistema Web `par-platform`)  
> **Domínio Oficial:** `https://psicologamichelecarvalho.com.br` (Registro.br, expiração em 13/12/2028)  
> **Stack:** HTML5 Semântico + CSS3 + JavaScript Vanilla (ES6+)  
> **Infraestrutura:** Registro.br → Cloudflare DNS (`athena.ns.cloudflare.com`, `harvey.ns.cloudflare.com`) → Cloudflare Pages (`site-externo-psi.pages.dev`)

---

## 1. Objetivo

Apresentar o trabalho clínico de forma acolhedora, ética e objetiva para mulheres adultas que buscam psicoterapia online, esclarecendo o formato do atendimento e facilitando o primeiro contato direto via **WhatsApp**.

- **Zero backend e zero banco de dados:** nenhum dado preenchido pelo visitante é armazenado em servidor.
- **Totalmente desacoplado do Sistema Web (`par-platform`):** sem links administrativos, sem compartilhamento de infraestrutura e sem exposição da API de prontuários.

---

## 2. Perfil do Atendimento

- **Modalidade:** 100% online, por videochamada (sessões de 50 minutos, valores a combinar).
- **Abordagem:** Terapia de Aceitação e Compromisso (TAC).
- **Público atendido:** **somente mulheres adultas.**
- **Canal de primeiro contato:** WhatsApp (`wa.me` com mensagem pré-preenchida).
- **Contato direto alternativo:** e-mail profissional, exibido no formulário e no rodapé.

---

## 3. Seções

1. **Cabeçalho / Navegação:** identidade profissional, links de ancoragem (`Sobre`, `Atendimento`, `Dúvidas`) e botão `Falar no WhatsApp`.
2. **Hero:** proposta acolhedora, atendimento online para mulheres adultas, CTAs (`Agendar primeira conversa` e `Como funciona`) e registro `CRP 06/232542 • Psicóloga Clínica`.
3. **Sobre mim:** apresentação, abordagem TAC, formação (UNIP / CRP-SP) e foto da profissional.
4. **Como funciona o atendimento:** logística prática (duração/frequência + valores a combinar, ambiente privado, sigilo ético) e os três passos do primeiro contato.
5. **Perguntas Frequentes:** acordeão nativo (`<details>`), cobrindo formato online, público, sigilo, primeira conversa e orientação em emergências.
6. **Contato via WhatsApp:** formulário 100% client-side com nome e campo opcional sobre o que a pessoa busca, montando a mensagem e abrindo `wa.me` pronto para envio.
7. **Rodapé:** CRP, e-mail, aviso de que o site é informativo, telefones de apoio (CVV 188 e SAMU 192) e aviso de que nenhum dado é armazenado.

---

## 4. Configuração (`public/js/config.js`)

| Campo | Estado atual |
| :--- | :--- |
| `crp` | Definido (`CRP 06/232542`) |
| `email` | Definido (`carvalhomichele.psi@gmail.com`) |
| `whatsappNumber` | Definido (`5511912771434`) |
| `isDraft` | `false` (modo produção) |

---

## 5. Infraestrutura e Ambientes

- **DNS / CDN:** Cloudflare (nameservers delegados no Registro.br: `athena.ns.cloudflare.com` e `harvey.ns.cloudflare.com`).
- **Cloudflare Pages:** projeto `site-externo-psi`, preset `None`, build command vazio, **Build output directory:** `public`.
- **Ambientes:**
  - Branch `hmg` → preview/homologação (`https://hmg.site-externo-psi.pages.dev` ou `https://hmg.psicologamichelecarvalho.com.br`).
  - Branch `main` → produção (`https://psicologamichelecarvalho.com.br` e `https://www.psicologamichelecarvalho.com.br`).
- **CI (`.github/workflows/ci.yml`):** valida `gitleaks`, arquivos obrigatórios em `public/`, sintaxe JS (`node --check`) e bloqueia placeholders ou `isDraft: true` na `main`.

---

## 6. Estrutura de Pastas

```text
site-externo-psi/
├── .github/
│   └── workflows/   # ci.yml (validação de arquivos, JS, placeholders e gitleaks)
├── docs/            # Escopo e referências (não vai para produção)
├── public/          # Diretório publicado na Cloudflare Pages (Build output directory: public)
│   ├── assets/      # Foto da profissional (michele.png)
│   ├── css/         # styles.css (tokens, layout e responsivo)
│   ├── js/          # config.js (dados editáveis) e main.js (menu, FAQ e mensagem WhatsApp)
│   └── index.html   # Página principal
├── README.md
└── .gitignore
```
