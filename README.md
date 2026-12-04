<div align="center">

# 💚 WD Portfolio — Winicius Daniel

**Meu portfólio pessoal: quem sou, o que construo e como falar comigo.**

Site feito do zero com **HTML, CSS e JavaScript puros**, com foco em design moderno, responsividade, animações e experiência do usuário.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)

<br>

<img src="docs/screenshots/hero-dark.webp" alt="Página inicial do portfólio no modo escuro" width="100%">

</div>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Prints](#-prints)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Como rodar localmente](#-como-rodar-localmente)
- [Deploy](#-deploy)
- [Projetos em destaque](#-projetos-em-destaque)
- [Sobre mim](#-sobre-mim)
- [Contato](#-contato)
- [Licença](#-licença)

---

## 🚀 Sobre o projeto

Este é o meu portfólio pessoal. Ele reúne em uma única página:

- **Apresentação**: quem eu sou e o que estou buscando.
- **Projetos**: um carrossel com os projetos que desenvolvi, com links para o código e para a versão online.
- **Stack**: as tecnologias com que trabalho.
- **Contato**: formulário e redes sociais para falar comigo.

O site não usa framework nem etapa de build. É HTML, CSS e JavaScript puros, com algumas bibliotecas leves carregadas via CDN para animações e efeitos visuais. A ideia foi praticar os fundamentos do front-end e caprichar no visual e na experiência de navegação.

---

## 📸 Prints

### 🏠 Início: modo escuro e modo claro

O site tem **tema escuro e claro**. A escolha fica salva no navegador e, na primeira visita, segue a preferência do sistema operacional.

| Modo escuro | Modo claro |
| :---: | :---: |
| <img src="docs/screenshots/hero-dark.webp" alt="Início no modo escuro"> | <img src="docs/screenshots/hero-light.webp" alt="Início no modo claro"> |

### 👤 Sobre mim

<img src="docs/screenshots/sobre.webp" alt="Seção Sobre mim" width="100%">

### 💼 Projetos em destaque

Carrossel com setas, arraste e rolagem. Cada card tem prévia, descrição, tecnologias e links.

<img src="docs/screenshots/projetos.webp" alt="Seção de projetos em destaque" width="100%">

### 🧰 Tecnologias

<img src="docs/screenshots/tecnologias.webp" alt="Seção de tecnologias" width="100%">

### ✉️ Contato

<img src="docs/screenshots/contato.webp" alt="Seção de contato com formulário" width="100%">

### 📱 Versão mobile

<div align="center">
  <img src="docs/screenshots/mobile.webp" alt="Portfólio no celular" width="320">
</div>

---

## ✨ Funcionalidades

| Recurso | Descrição |
| --- | --- |
| 🌗 **Tema claro/escuro** | Alterna com um clique, salva no `localStorage` e respeita `prefers-color-scheme`. Sem "piscar" ao carregar a página. |
| ⌨️ **Texto digitado** | Frases animadas no topo do site com Typed.js. |
| 🌌 **Fundo animado** | Partículas interativas (tsParticles), grade, gradientes e luzes de fundo. |
| 🖱️ **Brilho no cursor** | Um glow segue o mouse pela página. |
| 🧲 **Parallax nos ícones** | Os ícones de tecnologia ao redor da foto reagem ao movimento do mouse. |
| 🃏 **Efeito tilt 3D** | Cards inclinam suavemente com Vanilla-Tilt. |
| 🎞️ **Animações de entrada** | Seções aparecem ao rolar a página (AOS + IntersectionObserver). |
| 🎠 **Carrossel de projetos** | Navegação por setas, arraste com mouse/touch e rolagem. |
| 📊 **Barra de progresso** | Mostra o quanto da página já foi lida. |
| ⬆️ **Voltar ao topo** | Botão flutuante que aparece ao rolar. |
| 🔔 **Toasts** | Avisos rápidos ao clicar em links e ações. |
| ✉️ **Formulário de contato** | Monta o e-mail com nome, assunto e mensagem e abre o app de e-mail do visitante (`mailto:`), sem precisar de back-end. |
| 📄 **Download do currículo** | Botão para baixar o currículo em PDF. |
| 📱 **Responsivo** | Layout adaptado para desktop, tablet e celular, com menu hambúrguer. |
| ♿ **Acessibilidade** | HTML semântico, `aria-label`s, navegação por teclado e fechamento do menu com `Esc`. |

---

## 🛠 Tecnologias

**Base**

- **HTML5**: estrutura semântica.
- **CSS3**: variáveis CSS, Flexbox, Grid, animações, glassmorphism e media queries.
- **JavaScript (ES6+)**: interações, tema, carrossel, formulário e efeitos.

**Bibliotecas (via CDN)**

| Biblioteca | Uso |
| --- | --- |
| [Font Awesome 6](https://fontawesome.com/) | Ícones |
| [AOS](https://michalsnik.github.io/aos/) | Animações ao rolar |
| [Typed.js](https://github.com/mattboldt/typed.js) | Efeito de digitação |
| [Vanilla-Tilt](https://micku7zu.github.io/vanilla-tilt.js/) | Efeito de inclinação 3D |
| [tsParticles](https://particles.js.org/) | Partículas no fundo |

**Deploy**: [Vercel](https://vercel.com/)

---

## 📁 Estrutura de pastas

```text
DanielWn.site/
├── index.html            # Página principal (one-page)
├── apresentação.html     # Página "Sobre" (versão anterior)
├── projetos.html         # Página de projetos (versão anterior)
├── estilo-do-site.css    # Todos os estilos do site (temas, layout, animações)
├── script/
│   └── script do site.js # Toda a lógica: tema, menu, carrossel, efeitos, formulário
├── imagens/              # Foto, prévias dos projetos, favicon e currículo (PDF)
├── docs/
│   └── screenshots/      # Prints usados neste README
├── LICENSE               # Licença MIT
└── README.md
```

---

## 💻 Como rodar localmente

Não há dependências para instalar. Basta clonar o repositório e abrir o `index.html`.

```bash
git clone https://github.com/WnDaniel9/DanielWn.site.git
```

```bash
cd DanielWn.site
```

Depois, abra o `index.html` no navegador. Se preferir rodar com um servidor local (recomendado):

```bash
npx serve .
```

ou, com Python:

```bash
python3 -m http.server 5500
```

Em seguida, acesse `http://localhost:5500`. Pelo VS Code, a extensão **Live Server** também funciona.

> ℹ️ As bibliotecas de animação são carregadas via CDN, então é preciso estar conectado à internet para ver todos os efeitos.

---

## 🌐 Deploy

O site é publicado na **Vercel**. Como é um site estático, não há comando de build:

1. Importe o repositório na Vercel.
2. Em *Framework Preset*, escolha **Other**.
3. Deixe o *Build Command* vazio e o *Output Directory* como `./`.
4. Clique em **Deploy**. A cada `push` na branch principal, o site é atualizado automaticamente.

---

## 💼 Projetos em destaque

| Projeto | Descrição | Tecnologias | Links |
| --- | --- | --- | --- |
| **Portfolio Website** | Este site. | HTML · CSS · JavaScript | [Código](https://github.com/Trashyukon9/DanielWn.site) |
| **To Do List** | Gerenciador de tarefas com busca, filtros e categorias. | React · JavaScript · CSS · Vite | [Código](https://github.com/Trashyukon9/TodoList) · [Demo](https://todo-list-wnd.vercel.app/) |
| **Cube-Lab** | Experiência interativa 3D com cubo mágico. | React · TypeScript · CSS · Three.js | [Código](https://github.com/TrashYukon9/Cube-Lab) · [Demo](https://cube-lab-wn.vercel.app/) |

---

## 👨‍💻 Sobre mim

Sou **Winicius Daniel**, estudante de **Ciência da Computação** na Universidade Cruzeiro do Sul, em **São Paulo, Brasil**.

Sou apaixonado por criar aplicações modernas, intuitivas e com foco na experiência do usuário. Estou em busca da minha **primeira oportunidade profissional** na área de desenvolvimento, seja web, mobile, dados, IA ou automação, enquanto continuo evoluindo com projetos próprios.

🟢 **Open to Work**

---

## 📬 Contato

<div align="center">

[![Email](https://img.shields.io/badge/Email-winidrk%40gmail.com-22c55e?style=for-the-badge&logo=gmail&logoColor=white)](mailto:winidrk@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Winicius%20Daniel-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/winicius-daniel-89b4a7279)
[![GitHub](https://img.shields.io/badge/GitHub-Trashyukon9-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Trashyukon9)
[![Instagram](https://img.shields.io/badge/Instagram-tyk.daniwn-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/tyk.daniwn)

</div>

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

> A licença cobre o **código** do site. Minha foto, meu currículo e meus dados pessoais não devem ser reutilizados. Se usar este projeto como base, troque-os pelos seus. 🙂

<div align="center">

<br>

Feito com 💚 por **Winicius Daniel**

⭐ Se gostou do projeto, deixe uma estrela!

</div>
