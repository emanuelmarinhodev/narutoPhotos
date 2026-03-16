<h1 align="center">Naruto Photos Social Network 📷🍥</h1>

<p align="center">
  <strong>Uma rede social responsiva de fotos inspirada no universo de Naruto, construída com Vanilla JS, CSS Moderno e a Dattebayo API.</strong>
</p>

## 📖 Visão Geral

Este projeto é uma **Primeira Versão (v1.0)** de uma interface estilo rede social. O objetivo principal é consumir dados da [Dattebayo API](https://api-dattebayo.vercel.app/) e exibir uma galeria de personagens de Naruto em um elegante grid responsivo de imagens, simulando o feed de uma rede social de fotos (estilo Instagram).

### ✨ Funcionalidades

- **Grid Responsivo 3x3**: Um feed de fotos dinâmico que se adapta perfeitamente a computadores, tablets (2x2) e celulares (1 coluna).
- **Consumo de API Real**: Os dados (nomes, títulos e imagens dos personagens) são consumidos diretamente e em tempo real da Dattebayo API.
- **Busca Integrada**: Encontre facilmente seu personagem favorito através do campo de pesquisa no topo.
- **Paginação Animada**: Navegação limpa entre as infinitas páginas de ninjas na base de dados, com desativação automática nos limites da lista.
- **Design Moderno (Dark Mode)**: Cores e tipografias cuidadosamente selecionadas para remeter ao anime, com efeitos de _glassmorphism_ no cabeçalho e interações suaves (micro-animações de hover).

---

## 🚀 Como Rodar o Projeto

Este projeto foi construído utilizando apenas o chamado "Vanilla Front-End" (HTML puro, CSS puro e JavaScript puro). Isso significa que **não é necessário Node.js, NPM, Webpack, React ou qualquer outro build step complexo**.

Você tem algumas formas fáceis de rodar a aplicação na sua máquina:

### 1️⃣ Método Mais Simples (Abertura Direta)
Como o projeto não requer servidor local para funções básicas, você pode:
1. Clonar ou baixar esta pasta em seu computador.
2. Dar um duplo-clique no arquivo `index.html`.
3. O projeto abrirá no seu navegador padrão.

### 2️⃣ Método Local Server (Recomendado)
Para evitar problemas com algumas políticas de CORS do navegador, a melhor abordagem é rodar um servidor local básico no Visual Studio Code (VS Code):
1. Instale e abra o **Visual Studio Code**.
2. Vá em Extensões (`Ctrl + Shift + X`) e instale a extensão **Live Server** (do autor Ritwick Dey).
3. Abra a pasta do projeto no VS Code.
4. Clique com o botão direito no arquivo `index.html` e selecione **"Open with Live Server"**.
5. O navegador será aberto automaticamente rodando na porta `http://127.0.0.1:5500`.

### 3️⃣ Utilizando Python
Se você possui Python instalado, pode levantar um servidor HTTP nativo:
1. Abra o Terminal e navegue até a pasta do projeto.
2. Execute o comando: `python -m http.server 8080` (Para Python 3)
3. Acesse `http://localhost:8080` no seu navegador.

---

## 🛠️ Boas Práticas e Arquitetura Aplicadas

Embora seja um projeto inicial (Vanilla), foram aplicadas sólidas práticas de desenvolvimento e estruturação:

- **CSS Variables (CSS Custom Properties):** Um sistema de _Design Tokens_ centralizado em variáveis `:root` (`--primary-orange`, `--bg-dark`, etc.), garantindo que toda a aplicação seja tematizada por um único ponto de verdade.
- **Grid Limitado (CSS Grid Layout):** O layout utiliza nativamente `display: grid` com colunas proporcionais (`fr`), o que traz escalabilidade robusta em diversas proporções de tela.
- **Semantic HTML5:** O projeto utiliza tags descritivas e acessíveis como `<header>`, `<main>`, `<section>` e `<article>`, melhorando o ranqueamento SEO e a acessibilidade por leitores de tela.
- **Requisições Assíncronas (async/await):** Todo o consumo da Dattebayo API é feito de forma segura e não bloqueante utilizando a Fetch API nativa do JS combinada com `try/catch`. 
- **Estados Visíveis de UI:** Feedback visual ao usuário implementado corretamente (Indicador giratório em requisições de API `Carregando chakra...`, Empty States se uma busca falhar, etc).
- **Graceful Fallbacks:** Tratativas implementadas (usando o atributo HTML `onerror`) caso a API retorne caminhos de imagem inválidos ou quebrados, não destruindo o layout da rede social.

---

## 🎨 Layout Inspiracional

O design foca na imersão: O laranja energético contrasta sobre um fundo escuro elegante. Ícones leves e arredondados do **Boxicons**, juntamente de tipografias legíveis e robustas (`Nunito` e `Outfit` através do Google Fonts), compõem uma UX de alta qualidade, inspirada em grandes redes consagradas.

## 🤝 Próximos Passos (Evolução)
Sendo a **Versão 1.0**, algumas melhorias futuras (Roadmap):
- [ ] Implementar a exibição da Clã/Aldeia nas fotos.
- [ ] Ativar as opções interativas (Curtir ❤️, Comentar 💬 e Salvar).
- [ ] Criação de "Modo História" para os clãs principais utilizando mais rotas na API.
