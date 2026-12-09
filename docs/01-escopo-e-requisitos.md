# 01 — Escopo, Requisitos e Arquitetura do Site Externo

> **Projeto:** Site Externo Institucional (Psicologia Clínica Online)  
> **Repositório:** `site-externo-psi` (100% independente do Sistema Web `par-platform`)  
> **Domínio Alvo:** `michelecarvalho.psi.br` (Registro.br — exclusivo para profissionais com CRP)  
> **Stack:** HTML5 Semântico + CSS3 + JavaScript Vanilla (ES6+)  
> **Hospedagem Recomendada:** Cloudflare Pages (`hmg` + `prd`, gratuito, SSL automático)

---

## 1. Objetivo

Apresentar o trabalho clínico de forma acolhedora, ética e objetiva para potenciais pacientes (e responsáveis), esclarecendo o formato do atendimento e facilitando o primeiro contato direto via **WhatsApp**.

- **Zero backend e zero banco de dados:** nenhum dado preenchido pelo visitante é armazenado em servidor.
- **Totalmente desacoplado do Sistema Web (`par-platform`):** sem links administrativos, sem compartilhamento de infraestrutura e sem exposição da API de prontuários.

---

## 2. Perfil do Atendimento

- **Modalidade:** 100% online.
- **Público atendido:** mulheres, crianças e adolescentes.
- **Canal de primeiro contato:** WhatsApp (`wa.me` com mensagem pré-preenchida).

---

## 3. Seções Previstas

1. **Cabeçalho / Navegação:** nome/identidade profissional, links de ancoragem suaves (`Sobre`, `Atendimento`, `Dúvidas`, `Contato`) e botão de WhatsApp.
2. **Hero:** proposta acolhedora, destaque claro para **atendimento online para mulheres, crianças e adolescentes**, CRP e CTA principal para WhatsApp.
3. **Sobre a Profissional:** formação, abordagem psicológica, valores do processo terapêutico e fotografia (opcional).
4. **Como Funciona o Atendimento:**
   - Atendimento online (plataforma, privacidade, duração média).
   - Atendimento para mulheres.
   - Atendimento para crianças e adolescentes (incluindo o papel dos pais/responsáveis).
   - Como iniciar (primeiro contato pelo WhatsApp → alinhamento → agendamento).
5. **Perguntas Frequentes (FAQ):** acordeão leve em JS vanilla cobrindo sigilo, duração, atendimento online, remarcações e primeira conversa.
6. **Contato via WhatsApp (Mensagem Inteligente):**
   - Mini-formulário 100% client-side (nada enviado a servidor) com 3 campos simples:
     - Nome do visitante
     - Para quem é o atendimento (`Para mim`, `Para minha criança`, `Para adolescente`)
     - Breve descrição do que está buscando (opcional)
   - Ao clicar em **"Iniciar conversa no WhatsApp"**, o JavaScript monta automaticamente a mensagem acolhedora e abre `https://wa.me/55...` já preenchido.
   - Aviso ético/LGPD discreto: orientar a não detalhar informações sensíveis no campo, reforçando que nada fica salvo no site.
7. **Rodapé Ético e Institucional:** registro profissional (CRP), aviso de privacidade e nota orientativa sobre situações de emergência (**CVV 188** / **SAMU 192**), em conformidade com boas práticas do Código de Ética Profissional do Psicólogo.

---

## 4. Requisitos Não Funcionais

- **Mobile-first:** experiência impecável em celulares (principal canal de chegada via Instagram/WhatsApp).
- **Performance e SEO:** Lighthouse >= 90 em Performance, Acessibilidade, Boas Práticas e SEO; carregamento inicial < 1,5s.
- **Acessibilidade:** contraste WCAG 2.1 AA, navegação por teclado, HTML semântico e `aria-label` adequado.
- **Ambientes (Cloudflare Pages):**
  - Branch `hmg` → `https://hmg.michelecarvalho.psi.br` (validação visual e de textos).
  - Branch `main` → `https://michelecarvalho.psi.br` (produção).

---

## 5. Estrutura de Pastas

```text
site-externo-psi/
├── assets/          # Fotos, ícones, favicon, og-image
├── css/             # Estilos (tokens, layout, responsivo)
├── js/              # Menu mobile, acordeão FAQ e gerador de link WhatsApp
├── docs/            # Escopo e referências do site externo
├── index.html       # Página principal (a criar na Fase 1)
└── .gitignore
```
