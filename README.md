# Portfólio — Bianca Sineleck

Meu site pessoal de portfólio: quem sou, as tecnologias que uso, meus projetos e como falar comigo. O site existe em português e inglês.

**No ar:** https://biancasineleck.vercel.app

![Página inicial do portfólio](docs/home.jpg)

## O que tem no site

- **Início, Sobre, Competências, Projetos e Contato**, com animação de entrada ao rolar a página.
- **Tema claro e escuro**: na primeira visita segue o tema do sistema; um botão troca, e a escolha fica salva num cookie. O servidor já entrega a página no tema certo, sem piscar. As cores são variáveis por papel (`assets/style/theme.scss`), o contraste segue a WCAG AA nos dois temas (4,5:1 pra texto, 3:1 pra títulos grandes), e a regra "escolha salva, senão o sistema" é uma função pura testada com Vitest (`utils/theme.js`).
- **Português e inglês**: o idioma é detectado pelo navegador na primeira visita, e um botão troca entre os dois. Cada idioma tem a sua URL (`/` e `/en`).
- **Conteúdo em Markdown**: os textos do "Sobre" e a lista de projetos ficam em `content/pt` e `content/en`, separados do código.
- **SEO**: título e descrição por página, `lang` no HTML, links `hreflang` entre os idiomas e imagem de prévia para redes sociais.
- **Acessibilidade**: um `<h1>` por página, menu mobile utilizável pelo teclado, textos alternativos traduzidos e respeito à preferência "reduzir movimento" do sistema.
- **Formulário de contato** enviado pelo [Formspree](https://formspree.io).

## Tecnologias

- [Nuxt 4](https://nuxt.com) (Vue 3, Composition API com `<script setup>`)
- [Nuxt Content](https://content.nuxt.com) para os textos em Markdown
- [@nuxtjs/i18n](https://i18n.nuxtjs.org) para os dois idiomas
- SCSS, com fontes e espaçamentos em variáveis CSS (`assets/style/main.css`) e as cores dos dois temas em `assets/style/theme.scss`
- [Vitest](https://vitest.dev) para os testes
- [VueUse](https://vueuse.org) (`onClickOutside` no menu)
- Deploy na Vercel a cada push na `main`

## Estrutura

```
pages/            uma página por rota (index, about, tech, projects, contact)
components/       Header (menu), ThemeButton (claro/escuro) e TranslateButton (idioma)
composables/      useAnimateOnScroll (animação ao rolar), usePageSeo (título e descrição)
                  e useTheme (escolha de tema no cookie)
utils/theme.js    regra do tema, função pura testada em tests/theme.test.js
content/pt|en/    textos do "Sobre" e lista de projetos
i18n/locales/     textos curtos da interface em pt e en
data/tech.json    lista de tecnologias da página Competências
public/images/    fotos, prints dos projetos e ícones
```

## Rodando localmente

Precisa de Node.js 20.19+ ou 22.12+ (exigência do Nuxt 4).

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # testes (Vitest)
```

Para testar o build de produção (o mesmo que vai pro ar):

```bash
npm run build
node .output/server/index.mjs
```
