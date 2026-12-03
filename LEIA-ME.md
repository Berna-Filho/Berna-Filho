# Portfólio — Bernardo Valença

Site estático em HTML, CSS e JavaScript puro (sem bibliotecas).

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página inicial: apresentação, experiência, competências e contato |
| `projetos.html` | Cards dos projetos, com filtro por categoria |
| `estudos.html` | Links de estudo e inspirações |
| `style.css` | Todo o visual, com tema escuro (padrão) e tema claro |
| `script.js` | Botão de tema, filtro de projetos, botão "Copiar E-mail" e ano do rodapé |

**Os 5 arquivos precisam ficar na mesma pasta**, com esses nomes exatos.

## Como abrir

Dê dois cliques em `index.html`. Para ver as mudanças enquanto edita, use a extensão
**Live Server** do VS Code (botão direito no `index.html` → *Open with Live Server*).

## Como publicar de graça (GitHub Pages)

1. Crie um repositório no GitHub (ex.: `portfolio`) e envie os 5 arquivos para ele.
2. No repositório: **Settings → Pages**.
3. Em *Branch*, escolha `main` e a pasta `/ (root)`, e clique em **Save**.
4. Em alguns minutos o site fica no ar em `https://SEU-USUARIO.github.io/portfolio/`.

## Como adicionar um projeto novo

Em `projetos.html`, copie um bloco `<article class="card project-card" ...>` inteiro e troque os textos.
O `data-category` decide em qual filtro ele aparece:

- `data-category="academico"` → botão "Projeto 1 (Acadêmico)"
- `data-category="software"` → botão "Software & Jogos"

## O que foi corrigido em relação à versão original

- **Faltava o `script.js`**: sem ele, o botão de tema, o filtro de projetos e o "Copiar E-mail" não faziam nada.
- **Nomes de arquivo**: os arquivos estavam como `index.html.html` e `CSS_style.css`, mas as páginas procuram
  `index.html` e `style.css`. Com o nome errado, o site abre sem nenhum estilo e os links do menu quebram.
- **Script do antivírus**: as páginas tinham um `<script>` do Kaspersky colado no `<head>`, que entra quando a página é
  salva pelo navegador com o antivírus ligado. Ele foi removido.
- **Espaçamento**: o conteúdo encostava no menu porque a regra `.container` anulava o espaço do `main`.
- **Cards de projeto**: os textos ficavam espalhados pelo card. Agora ficam juntos e o botão fica sempre embaixo.
- **Filtro**: o `display: flex` dos cards impedia o atributo `hidden` de esconder os cards filtrados.
- **Tema claro**: o destaque da página inicial continuava escuro no tema claro.
- **Extras**: o tema escolhido é lembrado entre as páginas, o texto do botão mostra para qual tema ele vai mudar,
  há contorno visível para navegação por teclado, ícone na aba do navegador e ano automático no rodapé.
- **Card do SentinelaLog**: a descrição era genérica e foi reescrita com o que o sistema realmente faz.
