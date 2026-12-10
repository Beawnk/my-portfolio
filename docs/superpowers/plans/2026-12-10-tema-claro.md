# Tema claro — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** tema claro "Papel" + botão de tema, seguindo o sistema na primeira visita e lembrando a escolha num cookie, sem piscar e sem mudar o visual do tema escuro.

**Architecture:** as cores viram variáveis por papel em `assets/style/theme.scss` (escuro em `:root`, claro num mixin aplicado por `data-theme="light"` e por `prefers-color-scheme`). A regra de decisão é uma função pura em `utils/theme.js` (testada com Vitest); `useTheme` guarda a escolha no cookie e o `app.vue` escreve `data-theme` no `<html>` já no servidor.

**Tech Stack:** Nuxt 4, Vue 3 `<script setup>`, SCSS, @nuxtjs/i18n, Vitest (novo, dev).

**Spec:** `docs/superpowers/specs/2026-12-10-tema-claro-design.md`

## Global Constraints

- Código em JavaScript (o projeto não usa TypeScript nos componentes); nomes em inglês, textos visíveis via i18n em pt e en.
- Valores do claro, exatamente: fundo `#FAF7F2`, texto `#1F1B24`, superfície `#FFFFFF`, sombra `0 2px 10px rgba(60, 40, 20, .07)`, texto sobre pastel `#1F1B24`, textos coloridos `#8A5A00` · `#1F6E94` · `#B8306A` · `#1E7A4C` · `#6B46C1` (amarelo, azul, rosa, verde, lilás = `--highlight-text` … `-5`).
- No escuro, todo papel novo tem o valor que a propriedade tinha antes: o tema escuro não pode mudar visualmente.
- Cookie `theme`, valores `light` | `dark`, `maxAge` 1 ano, `sameSite: 'lax'`.
- Contraste: texto ≥ 4,5:1, bordas de campo ≥ 3:1, nos dois temas.
- Única dependência nova: `vitest` (devDependency). Nada de commit/push sem o ok da Bea.

## Review Focus

1. **Cookie com valor estranho** (`'blue'`, `''`, valor antigo): o site deve seguir o sistema, não quebrar. → testes do Task 1.
2. **Primeira visita sem cookie com o sistema escuro/claro:** a página já vem no tema do sistema, sem piscar, e o primeiro clique vai pro tema oposto ao que está na tela. → Task 1 (`nextTheme`) + verificação manual do Task 3.
3. **JavaScript desligado:** o tema ainda segue o sistema (só CSS). → verificação do Task 2.
4. **"Reduzir movimento" ligado:** troca de tema instantânea. → verificação do Task 3.
5. **Formulário no claro:** rótulos, bordas e mensagens de envio legíveis (pastel puro não pode sobrar como texto ou borda). → verificação do Task 4.

---

### Task 1: Regra do tema como função pura + Vitest

**Files:**
- Modify: `package.json` (devDependency `vitest`, script `"test": "vitest run"`)
- Create: `utils/theme.js`
- Test: `tests/theme.test.js`

**Interfaces:**
- Produces: `resolveTheme(preference: string | null | undefined, systemPrefersDark: boolean): 'light' | 'dark'` e `nextTheme(preference, systemPrefersDark): 'light' | 'dark'`, named exports de `utils/theme.js` (auto-importados pelo Nuxt).

- [ ] **Step 1: Instalar** `npm install -D vitest` e adicionar o script `test`.
- [ ] **Step 2: Escrever os testes que falham** em `tests/theme.test.js` (importando de `../utils/theme.js`):
  - `resolveTheme('light', true) === 'light'` e `resolveTheme('dark', false) === 'dark'` (escolha salva vence o sistema)
  - `resolveTheme(undefined, true) === 'dark'`, `resolveTheme(null, false) === 'light'` (sem escolha, segue o sistema)
  - `resolveTheme('blue', true) === 'dark'`, `resolveTheme('', false) === 'light'` (valor inválido = sem escolha)
  - `nextTheme(undefined, true) === 'light'`, `nextTheme(undefined, false) === 'dark'`, `nextTheme('light', true) === 'dark'`, `nextTheme('dark', false) === 'light'`
- [ ] **Step 3: Rodar** `npm test` → FAIL (módulo inexistente).
- [ ] **Step 4: Implementar** as duas funções em `utils/theme.js`; `nextTheme` = o oposto de `resolveTheme`.
- [ ] **Step 5: Rodar** `npm test` → 8 testes passando.

### Task 2: Cores por papel (o escuro não muda)

**Files:**
- Create: `assets/style/theme.scss`
- Modify: `nuxt.config.ts` (`css`: adicionar `'@/assets/style/theme.scss'` depois do `main.css`)
- Modify: `assets/style/main.css` (tirar o bloco de cores de `:root` e o `.light-theme` inteiro; fontes, tamanhos e espaçamentos ficam)
- Modify: `app.vue`, `components/Header.vue`, `components/TranslateButton.vue`, `pages/index.vue`, `pages/about.vue`, `pages/tech.vue`, `pages/projects.vue`, `pages/contact.vue`

**Interfaces:**
- Produces (variáveis CSS usadas pelos Tasks 3 e 4): `--background-color`, `--text-color`, `--dark-color`, `--highlight-color` … `-5` (como hoje), mais `--highlight-text` … `-5`, `--on-highlight-color`, `--card-shadow`, `--show-in-dark`, `--show-in-light` (valores `inline-flex`/`none`, pros ícones do botão), e `color-scheme`.

- [ ] **Step 1: `theme.scss`**: `:root` com os valores escuros (cores atuais; `--highlight-text-N` = o pastel N; `--on-highlight-color: #191919`; `--card-shadow: none`; `--show-in-dark: inline-flex`; `--show-in-light: none`; `color-scheme: dark`). Um `@mixin light-theme` com os valores claros da seção Global Constraints (`--show-in-dark: none`, `--show-in-light: inline-flex`, `color-scheme: light`), aplicado em `:root[data-theme="light"]` e em `@media (prefers-color-scheme: light) { :root:not([data-theme="dark"]) }`. Some `--link-color` (o único uso vira `--highlight-text-4`).
- [ ] **Step 2: Trocar os usos**, sem mudar nenhum valor no escuro:
  - todo `color: var(--highlight-color[-N])` (texto: títulos, `.name`, `.tech`, rótulos e mensagens do formulário, ano da linha do tempo, `strong` do Sobre) → `var(--highlight-text[-N])` do mesmo número; `projects.vue` `color: var(--link-color)` → `--highlight-text-4`
  - `border-color` dos campos em `contact.vue` → `--highlight-text` do mesmo número
  - `color: var(--background-color)` sobre pastel (`app.vue` `.btn`, hover do `Header.vue`, hover dos cards em `projects.vue`) → `var(--on-highlight-color)`
  - `projects.vue` `color: var(--light-color)` (variável inexistente) → `var(--text-color)`
  - SVGs do contato: `fill`/`stroke` fixos → `currentColor`; cor por classe no `.social-img` (`linkedin` → `--highlight-text-2`, `github` → `-3`, `email` → `--highlight-text`, novo `class="whatsapp"` → `-4`)
  - `box-shadow: var(--card-shadow)` nas superfícies: `.header .container`, `.media-kit`, `.card` e `.timeline-content` do Sobre, `.project-card`, `.tech-card`, `.card` do Contato
- [ ] **Step 3: Verificar que o escuro não mudou:** `npm run build`, `PORT=3123 node .output/server/index.mjs`, e no navegador comparar cor/fundo calculados (`getComputedStyle`) dos títulos, `.tech`, rótulos, botões e ícones do contato com o site publicado (https://biancasineleck.vercel.app): todos iguais.
- [ ] **Step 4: Verificar o claro sem JS:** no DevTools, emular `prefers-color-scheme: light` com o JavaScript desativado → página creme; com `document.documentElement.dataset.theme = 'dark'` volta ao escuro.

### Task 3: Escolha salva, botão e `<html data-theme>`

**Files:**
- Create: `composables/useTheme.js` (default export, como `useAnimateOnScroll`)
- Create: `components/ThemeButton.vue`
- Modify: `app.vue` (botão no template; `data-theme` e `theme-color` no `useHead`; transições)
- Modify: `i18n/locales/pt.json`, `i18n/locales/en.json`

**Interfaces:**
- Consumes: `nextTheme` (Task 1); `--show-in-dark`, `--show-in-light`, `--on-highlight-color` (Task 2).
- Produces: `useTheme(): { preference: Ref<'light' | 'dark' | undefined>, toggle(): void }`.

- [ ] **Step 1: `useTheme`**: `preference = useCookie('theme', { maxAge: 31536000, sameSite: 'lax' })`; `toggle()` lê `window.matchMedia('(prefers-color-scheme: dark)').matches` e grava `nextTheme(preference.value, systemPrefersDark)`.
- [ ] **Step 2: `app.vue`**: no `useHead` que já existe, `htmlAttrs['data-theme']` = `preference.value` quando for `'light'`/`'dark'` (senão `undefined`). `meta theme-color`: com escolha salva, uma tag com `#FAF7F2` (claro) ou `#191919` (escuro); sem escolha, as duas com `media="(prefers-color-scheme: light|dark)"`. Transição de `background-color`/`color` de 0,3 s no `#app` e nas superfícies; dentro do `@media (prefers-reduced-motion: reduce)` que já existe, zerar as transições de todos os elementos.
- [ ] **Step 3: `ThemeButton.vue`**: `<button type="button" class="btn">` fixo, `right: 20px`, logo acima do botão de idioma, mesmo tamanho e hover do `TranslateButton`. Dois SVGs inline: lua (`display: var(--show-in-light)`) e sol (`display: var(--show-in-dark)`), mostrando o tema pra onde vai trocar. É o CSS que escolhe o ícone, então servidor e navegador renderizam igual mesmo sem cookie. `aria-label` = `t('theme.toggle')`.
- [ ] **Step 4: i18n**: `theme.toggle` = "Alternar entre tema claro e escuro" / "Toggle light and dark theme". Rótulo genérico de propósito (desvio pequeno do spec): sem cookie, o servidor não sabe qual tema está na tela.
- [ ] **Step 5: Verificar:**
  - `npm test` passa.
  - Sem cookie e com o sistema claro (DevTools), a página carrega creme sem piscar; um clique vai pro escuro e grava `theme=dark`; ao recarregar, continua escuro; o `<html>` do HTML que vem do servidor já tem `data-theme="dark"` (`curl -H "Cookie: theme=dark" http://localhost:3123/ | grep data-theme`).
  - Com "reduzir movimento" emulado, a troca é instantânea.

### Task 4: Acabamento visual, contraste e README

**Files:**
- Modify: o que a revisão visual pedir (sombras, bordas), dentro dos arquivos do Task 2
- Modify: `README.md` (lista do que o site tem: "tema claro e escuro, seguindo o sistema, com escolha lembrada")

- [ ] **Step 1: Screenshot das 5 páginas nos dois temas**, em 1512 px e 375 px (pt e en numa delas), e comparar com o mockup aprovado (paleta Papel).
- [ ] **Step 2: Contraste:** script que lê `getComputedStyle` de todo elemento com texto e calcula a razão contra o fundo efetivo → nenhum par abaixo de 4,5:1 (texto) ou 3:1 (bordas dos campos), nos dois temas. Inclui as mensagens do formulário (forçar os estados `sent` e `error` com o `fetch` falso).
- [ ] **Step 3: README** atualizado.
- [ ] **Step 4: Commit**, só com o ok da Bea, incluindo o spec e este plano:
  ```bash
  git add -A
  git commit -m "add light theme with saved preference and system default"
  ```
