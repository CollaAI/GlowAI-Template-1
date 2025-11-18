# React SaaS Application

Uma aplicação SaaS completa desenvolvida com React + TypeScript, incluindo autenticação, dashboards de usuário e administrador, e gerador de JSON para chatbot.

## ✨ Destaques Recentes

- **Aparência do Site (Admin):** tela única para editar Hero e Quem Somos, gerenciar Produtos e Equipe, com botão de salvar explícito.
- **Fluxo de Salvamento Consciente:** alterações só são persistidas quando o admin clica em `Salvar alterações` na tela Aparência.
- **Upload de Imagens:** além de URL, é possível anexar imagens (Hero, Produtos e Equipe) via upload.
- **Toasts de Sucesso:** feedback visual bonito no canto superior direito ao salvar Aparência; no Chatbot, ao copiar e baixar JSON.
- **Chatbot UX:** download/cópia de JSON com confirmação via toast, sem redirecionamento.

## 🚀 Tecnologias Utilizadas

- **React 18** com TypeScript
- **Vite** - Build tool rápido
- **React Router DOM v6** - Roteamento
- **Tailwind CSS** - Estilização responsiva
- **Context API** - Gerenciamento de estado
- **Recharts** - Gráficos e visualizações
- **Lucide React** - Ícones
- **Axios** - Cliente HTTP (configurado)

## 📋 Funcionalidades

### Página Inicial
- Hero banner com call-to-action
- Seção Sobre a Empresa
- Catálogo de Produtos
- Benefícios e diferenciais
- Equipe e depoimentos
- Footer completo

### Sistema de Autenticação
- Login e Cadastro de usuários
- Controle de acesso baseado em roles (usuário/admin)
- Proteção de rotas privadas
- Persistência de sessão

### Dashboard do Usuário
- Visualização de produtos
- Carrinho de compras
- Histórico de pedidos
- Perfil do usuário

### Dashboard Administrativo
- Estatísticas e gráficos
- Gerenciamento de produtos (CRUD)
- Gerenciamento de empresa
- Gerenciamento de equipe
- Gerador de JSON para chatbot
- Aparência do Site (Hero, Quem Somos, Produtos, Equipe) com botão de salvar

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou pnpm

### Passos para executar o projeto

1. **Clone o repositório**
```bash
git clone [url-do-repositorio]
cd [nome-do-projeto]
```

2. **Instale as dependências**
```bash
npm install
# ou
pnpm install
```

3. **Execute o projeto em modo desenvolvimento**
```bash
npm run dev
# ou
pnpm dev
```

4. **Abra o navegador**
Acesse `http://localhost:5173`

## 🔑 Credenciais de Teste

### Admin
- Email: `admin@example.com`
- Senha: `admin123`

### Usuário Comum
- Email: `user@example.com` 
- Senha: `user123`

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── layout/       # Componentes de layout
│   └── ui/           # Componentes de UI
├── contexts/         # Contextos React (Auth)
├── hooks/            # Hooks customizados
├── pages/            # Páginas da aplicação
│   ├── admin/        # Páginas administrativas
│   ├── public/       # Páginas públicas
│   └── user/         # Páginas do usuário
├── router/           # Configuração de rotas
├── services/         # Serviços e utilitários
├── styles/           # Estilos globais
├── types/            # Definições TypeScript
└── utils/            # Funções utilitárias
```

## 🎯 Como Usar

### 1. Navegação Inicial
- Acesse a home page para conhecer a empresa e produtos
- Use o botão "Começar Agora" para ir para o login
- Use "Criar Conta" para se registrar como novo usuário

### 2. Dashboard do Usuário
- Visualize produtos disponíveis
- Adicione produtos ao carrinho
- Acompanhe seus pedidos
- Atualize seu perfil

### 3. Dashboard Administrativo
- Acesse com credenciais de admin
- Gerencie produtos (adicionar, editar, excluir)
- Configure informações da empresa
- Gerencie membros da equipe
- Use o gerador de JSON para chatbot
- Edite a Aparência do Site e clique em `Salvar alterações` para persistir

### 4. Gerador de JSON para Chatbot
- Acesse através do menu admin
- Configure mensagens de boas-vindas
- Defina opções de menu
- Configure respostas automáticas
- Exporte o JSON gerado
- Ao clicar em `Copiar`, um toast confirma `JSON copiado com sucesso`
- Ao clicar em `Baixar`, um toast confirma `Download realizado com sucesso`

## 🎨 Personalização

### Cores e Temas
Edite `tailwind.config.js` para modificar:
- Cores principais
- Fontes
- Espaçamentos
- Breakpoints responsivos

### Componentes
- Todos os componentes estão em `src/components/`
- Use os componentes de UI para manter consistência
- Siga os padrões estabelecidos

### Aparência do Site (Admin)
- Página: `src/pages/admin/SiteConfig.tsx`
- Salvar explícito: botão no final que grava Aparência, Produtos e Equipe
- Upload de imagem: suportado via input file (Hero, Produtos, Equipe)
- Toast verde de sucesso ao salvar, com redirecionamento automático para Home

### Mock Data
- Os dados mock estão em `src/services/storageService.ts`
- Modifique para testar diferentes cenários
- Adicione mais produtos, usuários ou empresas

## 🔒 Segurança

- Sistema de autenticação com proteção de rotas
- Validação de formulários
- Sanitização de inputs
- Controle de acesso baseado em roles

## 📱 Responsividade

O projeto é totalmente responsivo com:
- Mobile-first approach
- Breakpoints: sm, md, lg, xl, 2xl
- Componentes adaptativos
- Menu hambúrguer para mobile

## 🚀 Build e Deploy

### Build para produção
```bash
npm run build
# ou
pnpm build
```

### Preview do build
```bash
npm run preview
# ou
pnpm preview
```

### Deploy
O projeto está pronto para deploy em:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Qualquer servidor estático

## 📊 Funcionalidades do Admin Dashboard

### Estatísticas
- Receita mensal
- Total de pedidos
- Produtos ativos
- Usuários cadastrados

### Gerenciamento de Produtos
- Listar todos os produtos
- Adicionar novo produto
- Editar produto existente
- Excluir produto
- Upload de imagem

### Gerenciamento da Empresa
- Editar informações da empresa
- Atualizar missão, visão e valores
- Gerenciar contatos

### Gerenciamento de Equipe
- Adicionar membros
- Editar informações
- Definir cargos

### Gerador de JSON para Chatbot
- Interface visual para configuração
- Preview em tempo real
- Exportação de JSON
- Templates pré-definidos
- Toasts de sucesso para copiar/baixar o JSON

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview do build
- `npm run lint` - Executa linter
- `npm run typecheck` - Verifica tipos TypeScript

## 📞 Suporte

Para problemas ou dúvidas:
1. Verifique os logs no console do navegador
2. Confira a estrutura de pastas
3. Verifique se todas as dependências estão instaladas
4. Certifique-se de usar Node.js versão 16+

## 📄 Licença

Este projeto está disponível para uso e modificação conforme necessário.