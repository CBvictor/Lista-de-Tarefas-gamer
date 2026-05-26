# ⚔️ Daily Missions — Lista de Tarefas Gamificada

> **Transforme sua rotina em uma aventura épica.** Um sistema de missões diárias com pontuação, penalidades e ranks — feito para quem gosta de games, animes e tecnologia.

---

## 🎮 Sobre o Projeto

**Daily Missions** é uma lista de tarefas gamificada pensada para tornar a produtividade diária mais engajante. Cada tarefa é uma "missão". Concluir missões mantém ou aumenta seus **Pontos de Honra**. Esquecer missões faz você perder pontos — e ainda ativa uma **penalidade gamer** personalizada.

O projeto foi desenvolvido com **HTML, CSS e JavaScript puro**, sem frameworks ou dependências externas, e é totalmente funcional no navegador com dados persistidos via `localStorage`.

---

## ✨ Funcionalidades

| Feature | Descrição |
|---|---|
| ➕ **Adicionar missão** | Campo de texto + botão (ou tecla Enter) |
| ✔ **Concluir missão** | Ganha +1 ponto de honra |
| ✘ **Marcar como esquecida** | Perde 1 ponto + penalidade aleatória |
| 🗑 **Excluir missão** | Remove o card da lista |
| 🧹 **Limpar tudo** | Apaga todas as missões com confirmação |
| 📊 **Estatísticas** | Contador de total, concluídas, esquecidas e pendentes |
| 🔍 **Filtros** | Filtrar por: Todas, Pendentes, Concluídas, Esquecidas |
| 🏆 **Sistema de Rank** | Rank S → F com mensagens motivacionais |
| ☠️ **Penalidades** | Banner de punição aleatória ao esquecer uma missão |
| 💾 **Persistência** | Dados salvos no `localStorage` (sobrevivem ao fechar o navegador) |
| 📱 **Responsivo** | Layout adaptado para celular e computador |

---

## 🎯 Sistema de Pontuação

| Ação | Efeito |
|---|---|
| Início | 10 pontos |
| Concluir missão | +1 ponto (máx. 10) |
| Esquecer missão | -1 ponto + penalidade |
| Chegar em 10 pontos | 🏆 **Rank S — Herói Lendário** |
| Chegar em 0 pontos | 💀 **GAME OVER da Produtividade** |

### Tabela de Ranks

| Pontos | Rank | Título |
|---|---|---|
| 10 | 🏆 S | Herói Lendário |
| 8–9 | ⭐ A | Aventureiro Elite |
| 6–7 | 🗡️ B | Guerreiro Dedicado |
| 4–5 | 🛡️ C | Iniciante Promissor |
| 2–3 | 💀 D | Em Perigo! |
| 1 | ☠️ F | Zona de Risco Crítico! |
| 0 | 💀 — | GAME OVER |

### Penalidades possíveis

- ⚔️ 2 horas sem jogar
- 📵 1 hora sem celular
- 🚫 Sem anime hoje
- 📚 30 min de estudo extra
- 🏠 Organizar o quarto antes de jogar
- 😴 Dormir mais cedo hoje
- 🚶 Fazer uma caminhada curta

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — estrutura semântica e acessível
- **CSS3** — variáveis CSS, Flexbox, Grid, animações, responsividade
- **JavaScript ES6+** — manipulação de DOM, eventos, localStorage
- **Google Fonts** — Orbitron (display) + Exo 2 (corpo)
- **Sem frameworks** — 100% vanilla

---

## 📁 Estrutura de Pastas

```
daily-missions/
├── index.html    # Estrutura da aplicação
├── style.css     # Estilos (tema neon dark gamer)
├── script.js     # Lógica da aplicação
└── README.md     # Documentação
```

---

## 🚀 Como Executar

### Opção 1 — Abrir direto no navegador

1. Faça o download ou clone o repositório
2. Abra o arquivo `index.html` no seu navegador
3. Pronto! Nenhuma instalação necessária

### Opção 2 — Live Server (recomendado para desenvolvimento)

1. Instale a extensão **Live Server** no VS Code
2. Clique com botão direito em `index.html`
3. Selecione **"Open with Live Server"**

### Opção 3 — Python HTTP Server

```bash
# Python 3
python -m http.server 3000

# Acesse: http://localhost:3000
```

---

## 💡 Ideias de Melhorias Futuras

- [ ] **Sistema de conquistas** — badges desbloqueáveis por metas cumpridas
- [ ] **Categorias de missão** — trabalho, estudo, saúde, pessoal
- [ ] **Timer Pomodoro** integrado por missão
- [ ] **Histórico de missões** por dia/semana
- [ ] **Animações de level up** ao atingir Rank S
- [ ] **Sons e efeitos** de acerto/erro (Web Audio API)
- [ ] **Modo escuro / claro** alternável
- [ ] **Exportar missões** em .txt ou .json
- [ ] **PWA** — instalar como app no celular
- [ ] **Sincronização** com backend (Node.js + MongoDB)
- [ ] **Modo multiplayer** — compete com amigos por rank

---

## 🎨 Design

O visual foi pensado para um público jovem fã de games e tecnologia:

- **Paleta neon dark**: fundo preto profundo + detalhes em ciano elétrico, roxo e verde neon
- **Tipografia**: Orbitron (futurista/gamer) + Exo 2 (leitura moderna)
- **Barra de HP** estilo RPG com segmentos visuais
- **Partículas flutuantes** animadas no fundo
- **Cards com borda lateral** colorida por status
- **Efeitos hover** com glow neon nos botões
- **Banner de penalidade** animado com slide-down

---

## 📂 Uso como Portfólio no GitHub

Este projeto foi desenvolvido como um **projeto de portfólio completo** e pode ser publicado diretamente no seu perfil do GitHub. Ele demonstra:

- Habilidade com **HTML semântico e acessível**
- Domínio de **CSS moderno** (variáveis, animações, responsividade)
- **JavaScript puro** organizado, comentado e funcional
- Conhecimento de **UX/UI** voltada para o público-alvo
- Boas práticas como **localStorage**, **delegação de eventos** e **escape de HTML**

> 💬 **Sugestão de descrição para o GitHub:**
> *"Lista de tarefas gamificada com sistema de pontuação, ranks e penalidades. Desenvolvida com HTML, CSS e JavaScript puro, sem frameworks. Interface neon dark inspirada em jogos e animes."*

---

## 👨‍💻 Autor

Feito com ☕ e muito JavaScript puro.

---

## 📄 Licença

Projeto de uso livre. Sinta-se à vontade para modificar, estudar e publicar como portfólio.
