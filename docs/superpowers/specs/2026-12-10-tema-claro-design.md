# Tema claro — design

Data: 10/12/2026 · Projeto: my-portfolio (Nuxt 4)

## Por quê

A Bea quer um tema claro pra **mostrar que sabe montar tema claro/escuro** e pela **acessibilidade**
(quem lê melhor em fundo claro). Pediu bastante esforço pra ficar bonito.

## Objetivos

- Tema claro com a mesma identidade do escuro: "o mesmo site, versão clara".
- Na primeira visita, seguir o tema do sistema da pessoa; um botão troca, e a escolha é lembrada.
- Contraste WCAG AA nos dois temas: texto ≥ 4,5:1, títulos grandes (≥ 24 px em negrito) ≥ 3:1, bordas de campo ≥ 3:1.
- Código que mostre que ela entende como o tema funciona por dentro.

**Fora do escopo:** seletor de 3 estados (sistema/claro/escuro), versões claras das fotos e prints,
mudanças de layout.

**Seria um fracasso se:** a página piscasse no tema errado ao carregar; algum texto ficasse
difícil de ler; o modo claro parecesse outro site.

## Abordagens consideradas

| | Como | Por que sim / por que não |
|---|---|---|
| **A. Feito à mão** ✅ | Cores em variáveis por papel, cookie + `prefers-color-scheme`, botão próprio | Sem dependência nova; o código mostra o mecanismo, que é o objetivo de vitrine |
| B. `@nuxtjs/color-mode` | Módulo pronto | Dependência a mais e esconde justamente a parte que ela quer mostrar |
| C. Só seguir o sistema | Só CSS | Sem escolha da pessoa: mais fraco em acessibilidade e como vitrine |

**Escolhida: A** (pela Bea).

## Paleta clara: "Papel" (escolhida pela Bea)

| Papel (variável) | Escuro (hoje) | Claro |
|---|---|---|
| Fundo da página `--background-color` | `#191919` | `#FAF7F2` (creme) |
| Texto `--text-color` | `#FFFFFF` | `#1F1B24` |
| Superfície dos cards `--dark-color` | `#252525` | `#FFFFFF` |
| Sombra dos cards `--card-shadow` (nova) | `none` | `0 2px 10px rgba(60, 40, 20, .07)` |
| Blocos pastel `--highlight-color` … `-5` | pastéis atuais | **iguais** |
| Texto sobre pastel `--on-highlight-color` (nova) | `#191919` | `#1F1B24` |
| Títulos grandes coloridos `--highlight-title` … `-5` (novas) | os próprios pastéis | `#BD811B` amarelo · `#3896C0` azul · `#D46A96` rosa · `#2EA062` verde · `#A17AD8` lilás |
| Texto pequeno colorido e bordas `--highlight-text` … `-5` (novas) | os próprios pastéis | `#9B6508` amarelo · `#2C7899` azul · `#C63A75` rosa · `#257F4E` verde · `#8856CE` lilás |

Revisão da Bea (10/12, opção "B · Pastel vivo"): títulos o mais claro possível dentro de 3:1 (mínimo da WCAG pra texto grande, ≥ 24 px em negrito); textos pequenos e bordas no limite de 4,5:1.

## Como funciona (decisões da Bea)

- **Mecanismo A**, paleta **Papel**.

## Decisões minhas (podem ser corrigidas)

- **Papéis de cor:** os 21 lugares que usam pastel como *cor de texto* passam a usar
  `--highlight-text-N`; os 3 lugares que usam `--background-color` como texto sobre pastel
  (hover do menu, hover dos cards, botão) passam a usar `--on-highlight-color`. Bordas dos
  campos do formulário também usam `--highlight-text-N` (precisam de 3:1). No escuro, os valores
  são os mesmos de hoje, então **o tema escuro não muda visualmente**.
- **Onde ficam as cores:** novo `assets/style/theme.scss` com os dois conjuntos de variáveis.
  O claro é um mixin aplicado duas vezes: em `:root[data-theme="light"]` (escolha salva) e em
  `@media (prefers-color-scheme: light) { :root:not([data-theme="dark"]) }` (sistema).
  `color-scheme: light/dark` também é ajustado, pra barras de rolagem e campos nativos
  acompanharem. O rascunho `.light-theme` do `main.css` sai.
- **Sem piscar:** a escolha fica no cookie `theme` (`light` ou `dark`, 1 ano). O servidor lê o
  cookie e já manda o `<html data-theme="…">`. Sem cookie, não há atributo e o CSS segue o sistema,
  então também não pisca.
- **Regra de decisão numa função pura** (`utils/theme.js`): `resolveTheme(preference, systemPrefersDark)`
  e `nextTheme(preference, systemPrefersDark)`, testadas com **Vitest** (`tests/theme.test.js`,
  script `npm test`). O composable `useTheme` só guarda o estado (cookie), aplica no `<html>` e
  delega a regra pra essas funções.
- **Botão:** `ThemeButton.vue`, fixo no canto inferior direito, **acima** do botão de idioma, no
  mesmo estilo. Mostra o ícone do tema pra onde vai trocar (lua no claro, sol no escuro), com
  `aria-label` traduzido ("Ativar tema escuro" / "Activate dark theme").
  ```
                         ┌─────┐
                         │  ☾  │  ← tema
                         └─────┘
                         ┌─────┐
                         │文 EN│  ← idioma (já existe)
                         └─────┘
  ```
- **Transição:** ao trocar, as cores mudam suavemente (0,3 s, como o resto do site); com
  "reduzir movimento", a troca é instantânea.
- **Barra do navegador no celular:** `<meta name="theme-color">` com a cor do fundo de cada tema.
- **Ícones do Contato:** as cores fixas dos SVGs viram `currentColor`, coloridos pelo CSS com
  `--highlight-text-N`.
- **Correção junto:** `projects.vue` usa `var(--light-color)`, que não existe; vira `--text-color`.
- README: "tema claro/escuro" entra na lista do que o site tem.

## O que fica pro executor

- Ajuste fino de sombras e bordas página a página, conferido em screenshot nos dois temas,
  em desktop e celular.
- Conferir no navegador o contraste de cada par texto/fundo (script de contraste + DevTools).

## Dependência nova

- `vitest` (só desenvolvimento, não vai pro site publicado): pra testar a função pura do tema,
  seguindo a regra do projeto de "regra de negócio em função pura testada".
