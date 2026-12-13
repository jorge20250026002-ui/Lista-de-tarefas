# ✅ Lista de Tarefas

Aplicação web para organizar tarefas do dia, com prazo, status e barra de progresso. Feita com HTML, CSS e JavaScript puro, e os dados ficam salvos no navegador.

![Tela da aplicação](tela.png)

## Funcionalidades

- Adicionar tarefas com título e prazo opcional
- Três status: **Pendente**, **Em andamento** e **Concluída**
- Marcar como concluída com um clique no checkbox
- Filtro por status, com contador em cada filtro
- Barra de progresso com o percentual de tarefas concluídas
- Ordenação automática por prazo, com as concluídas no fim da lista
- Destaque para tarefas atrasadas e que vencem hoje
- Botão para limpar todas as tarefas concluídas
- Dados salvos automaticamente com `localStorage`, então continuam ao recarregar a página
- Layout responsivo

## Tecnologias

- HTML5
- CSS3 (variáveis CSS, flexbox e responsividade)
- JavaScript (manipulação do DOM, delegação de eventos e `localStorage`)

## Como rodar

Não precisa instalar nada.

```bash
git clone https://github.com/jorge20250026002-ui/lista-de-tarefas.git
```

Abra o arquivo `index.html` no navegador.

## Estrutura do projeto

```
lista-de-tarefas/
├── index.html   # Estrutura da página
├── style.css    # Estilos
├── script.js    # Lógica da aplicação
└── tela.png     # Print usado neste README
```

## Aprendizados

- Manipulação do DOM e tratamento de eventos
- Delegação de eventos em listas geradas dinamicamente
- Persistência de dados no navegador com `localStorage`
- Filtragem, ordenação e renderização dinâmica de listas
- Cuidado com segurança ao inserir texto do usuário na página (escape de HTML)

## Possíveis melhorias

- Editar o título de uma tarefa
- Categorias e prioridades
- Tema claro e escuro

## Autor

**Jorge Augusto** — Estudante de Ciência da Computação na UERN
GitHub: [jorge20250026002-ui](https://github.com/jorge20250026002-ui) · LinkedIn: [seu-link-do-linkedin]