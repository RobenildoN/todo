# 📝 ToDo List

Uma aplicação moderna de lista de tarefas construída com React, TypeScript e Tailwind CSS. Este projeto oferece uma interface limpa e intuitiva para gerenciar suas tarefas diárias.

## ✨ Funcionalidades

- ✅ **Criar tarefas** - Adicione novas tarefas facilmente
- ✏️ **Editar tarefas** - Modifique o título das suas tarefas
- ☑️ **Marcar como concluída** - Controle o status das suas tarefas
- 🗑️ **Excluir tarefas** - Remova tarefas desnecessárias
- 💾 **Persistência local** - Suas tarefas são salvas no localStorage
- 📊 **Resumo de tarefas** - Visualize estatísticas das suas tarefas
- 🎨 **Interface responsiva** - Funciona perfeitamente em desktop e mobile
- ⚡ **Loading states** - Feedback visual durante carregamento

## 🛠️ Tecnologias Utilizadas

- **React 19** - Biblioteca para construção da interface
- **TypeScript** - Tipagem estática para JavaScript
- **Tailwind CSS 4** - Framework CSS utilitário
- **Vite** - Build tool e dev server
- **React Router** - Roteamento da aplicação
- **use-local-storage** - Hook para persistência local
- **class-variance-authority** - Utilitário para variantes de componentes
- **vite-plugin-svgr** - Importação de SVGs como componentes React

## 🚀 Como executar

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd todo
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
```

4. Abra seu navegador e acesse `http://localhost:5173`

### Scripts disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera a build de produção
- `npm run preview` - Visualiza a build de produção
- `npm run lint` - Executa o linter ESLint

## 📁 Estrutura do Projeto

```
src/
├── assets/           # Recursos estáticos (ícones, imagens)
├── components/       # Componentes reutilizáveis
├── core-components/  # Componentes específicos da aplicação
├── helpers/          # Funções utilitárias
├── hooks/            # Custom hooks
├── models/           # Tipos e interfaces TypeScript
└── pages/            # Páginas da aplicação
```

### Componentes principais

- **TaskList** - Lista de tarefas
- **TaskItem** - Item individual de tarefa
- **TaskSummary** - Resumo estatístico das tarefas
- **Header** - Cabeçalho da aplicação
- **Footer** - Rodapé da aplicação

### Hooks customizados

- **useTasks** - Gerencia o estado e carregamento das tarefas
- **useTask** - Operações CRUD para tarefas individuais

## 🎨 Design System

O projeto utiliza um design system próprio com componentes reutilizáveis:

- **Button** - Botões com variantes
- **ButtonIcon** - Botões com ícones
- **Card** - Containers com estilo
- **Container** - Wrapper responsivo
- **Icon** - Componente para ícones SVG
- **InputText** - Campo de texto
- **InputCheckbox** - Checkbox customizado
- **Badge** - Indicadores visuais
- **Text** - Componente de texto tipado
- **Skeleton** - Loading placeholders

## 🔧 Funcionalidades Técnicas

### Gerenciamento de Estado

- **Estado local** com React hooks
- **Persistência** no localStorage do navegador
- **Estados de loading** para melhor UX

### Tipos TypeScript

```typescript
interface Task {
  id: string;
  title: string;
  concluded?: boolean;
  state?: TaskState;
}

enum TaskState {
  Creating = 'creating',
  Created = 'created'
}
```

### Roteamento

- Página inicial (`/`) - Lista de tarefas
- Página de componentes (`/componentes`) - Showcase dos componentes

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ durante o curso da Rocketseat.

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!