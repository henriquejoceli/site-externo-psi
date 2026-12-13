# 01 — Escopo, Requisitos e Arquitetura do Site Externo

> **Projeto:** Site Externo Institucional (Psicologia Clínica Online)  
> **Repositório:** `site-externo-psi` (100% independente do Sistema Web `par-platform`)  
> **Domínio Alvo:** `michelecarvalho.psi.br` (Registro.br — exclusivo para profissionais com CRP)  
> **Stack:** HTML5 Semântico + CSS3 + JavaScript Vanilla (ES6+)  
> **Hospedagem Recomendada:** Cloudflare Pages (`hmg` + `prd`, gratuito, SSL automático)

---

## 1. Objetivo

Apresentar o trabalho clínico de forma acolhedora, ética e objetiva para mulheres adultas que buscam psicoterapia online, esclarecendo o formato do atendimento e facilitando o primeiro contato direto via **WhatsApp**.

- **Zero backend e zero banco de dados:** nenhum dado preenchido pelo visitante é armazenado em servidor.
- **Totalmente desacoplado do Sistema Web (`par-platform`):** sem links administrativos, sem compartilhamento de infraestrutura e sem exposição da API de prontuários.

---

## 2. Perfil do Atendimento

- **Modalidade:** 100% online, por videochamada.
- **Público atendido:** **somente mulheres adultas.** Crianças, adolescentes e homens não são atendidos, e o site deixa isso explícito para evitar contatos fora do perfil.
- **Canal de primeiro contato:** WhatsApp (`wa.me` com mensagem pré-preenchida).
- **Contato direto alternativo:** e-mail profissional, exibido no formulário e no rodapé.

---

## 3. Seções

1. **Cabeçalho / Navegação:** identidade profissional, links de ancoragem (`Sobre`, `Atendimento`, `Dúvidas`) e botão de WhatsApp.
2. **Hero:** proposta acolhedora, atendimento online para mulheres adultas, CRP e CTA para WhatsApp.
3. **Sobre a Profissional:** texto de apresentação, valores do atendimento e foto.
4. **Como Funciona o Atendimento:** atendimento online, público atendido, sigilo e os três passos do primeiro contato.
5. **Perguntas Frequentes:** acordeão nativo (`<details>`), cobrindo formato online, público, sigilo, primeira conversa e orientação em emergências.
6. **Contato via WhatsApp:** formulário com nome e campo opcional sobre o que a pessoa busca. Ao enviar, o JavaScript monta a mensagem e abre o `wa.me` pronto para envio. Não há campo para escolher público, já que o atendimento é só para mulheres adultas.
7. **Rodapé:** CRP, e-mail, aviso de que o site é informativo, telefones de apoio (CVV 188 e SAMU 192) e aviso de que nenhum dado é armazenado.

---

## 4. Configuração e Placeholders

Os dados ficam em `js/config.js`. Enquanto a flag `isDraft` estiver `true`, o site mostra um aviso de revisão no topo.

| Campo | Estado atual |
| :--- | :--- |
| `crp` | PLACEHOLDER (`CRP 00/00000`), aguardando número real |
| `email` | Definido |
| `whatsappNumber` | Definido |
| `isDraft` | `true`, trocar para `false` antes de publicar |

---

## 5. Requisitos Não Funcionais

- **Mobile-first:** experiência completa em celular, principal canal de chegada.
- **Performance e SEO:** Lighthouse >= 90 em Performance, Acessibilidade, Boas Práticas e SEO; carregamento inicial < 1,5s.
- **Acessibilidade:** contraste WCAG 2.1 AA, navegação por teclado, HTML semântico, `alt` na foto e `aria-label` nos controles.
- **Privacidade:** nenhum dado do visitante é gravado. Só o link `wa.me` é aberto com a mensagem.
- **Ambientes (Cloudflare Pages):**
  - Branch `hmg` → `https://hmg.michelecarvalho.psi.br` (validação visual e de textos).
  - Branch `main` → `https://michelecarvalho.psi.br` (produção).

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
└── .gitignore
```
