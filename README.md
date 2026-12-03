# Minha Plataforma IA Agent

Open source autonomous software development agent.

## 🚀 Início Rápido

### 1. Prerequisites

- Node.js (versão 20+)
- Git
- Ollama (para IA local)

### 2. Instalação

```bash
git clone https://github.com/alfredo1995/ia-agent-platform.git
cd ia-agent-platform
npm install
```

### 3. Configurar Ollama

```bash
# Iniciar servidor
ollama serve

# Baixar modelo recomendado
ollama pull qwen2.5-coder
```

### 3. Executar

```bash
npm start
```

## 📋 Comandos Interativos

Ao iniciar, digite comandos:

- `/sair` / `/exit` - Encerrar
- `/reset` - Reiniciar contexto
- `/help` - Mostrar ajuda
- `/status` - Status da tarefa
- `/historico` - Histórico de conversas

## 🤖 Modelos Recomendados

- __qwen2.5-coder__: Melhor equilíbrio entre capacidade e velocidade
- __deepseek-coder__: Ótimo para refatoring e debugging
- __code-llama__: Grande modelo, mais lento mas poderoso

### Configurar Modelo

```bash
# Definir modelo no agent
# No prompt: defina modelo qwen2.5-coder
```

## 🏗️ Arquitetura Técnica

### Estrutura de Pastas

```
ia-agent-platform/
├── src/
│   ├── agent.ts          - Núcleo do agente (loop Plan→Exec→Verify)
│   ├── ai-layer.ts       - Camada de IA (Ollama/LiteLLM)
│   ├── types.ts          - Interfaces do sistema (SystemConfig, TaskStep, etc.)
│   ├── planner.ts        - TaskPlanner (planejamento de tarefas)
│   ├── tools.ts          - 4 ferramentas modulares
│   ├── base.ts           - BaseTool abstrato
│   ├── file-read.ts      - FileReadTool (ler arquivos)
│   ├── file-write.ts     - FileWriteTool (escrever/editar)
│   ├── command-exec.ts   - CommandExecuteTool (executar comandos)
│   ├── npm-install.ts    - NpmInstallTool (instalar dependências)
│   └── index.ts          - Ponto de entrada (exports principais)
├── package.json          - Dependências e scripts
├── tsconfig.json         - Configuração TypeScript
└── README.md             - Documentação
```

### Fluxo do Agente

```
┌─────────────────────────────────────────────────────────────────┐
│                    MINHA PLATAFORMA IA AGENT                     │
├─────────────────────┬─────────────────────┬───────────────────────┤
│   CAMADA DE INTERFACE │   CAMADA DE AGENTE   │   CAMADA DE LLM        │
│ (Terminal/Terminal) │ (Planning/Reasoning) │ (Ollama/API Remota)    │
├─────────────────────┼─────────────────────┼───────────────────────┤
│  Persistence Layer  │   Tool System       │   Model Router         │
│ (SQLite/JSON Files) │ (File/Git/Cmd/Shell)│ (Local/Remote Switch)  │
└─────────────────────┴─────────────────────┴───────────────────────┘
           ↕                   ↕                   ↕
   Workspace Context   Task Planner        Prompt Builder & Formatter
```

### Loop de Planejar → Executar → Verificar

1. **🧠 PLANEJAMENTO** (1/3)
   - Interpretar solicitação em linguagem natural
   - Analisar projeto inteiro
   - Planejar tarefas complexas
   - Gerar etapas estruturadas

2. **⚡ EXECUÇÃO** (2/3)
   - **file_read**: Ler arquivos de código
   - **file_write**: Criar/Editar arquivos
   - **command_exec**: Executar comandos de terminal
   - **npm_install**: Instalar dependências
   - Aprovação requerida para operações sensíveis

3. **✅ VERIFICAÇÃO** (3/3)
   - Conferir resultados antes de concluir
   - Identificar e corrigir erros
   - Manter contexto e memória do projeto
   - Gerar resposta final formatada

## 🛠️ Tecnologias Utilizadas

| Área | Tecnologia | Justificativa |
|------|------------|---------------|
| **Linguagem** | TypeScript | Type safety, escalabilidade |
| **Runtime** | Node.js 20+ | Multiplatform, ecosystem rico |
| **IA Local** | Ollama | Gratuito, sem custos de API |
| **IA Remota** | LiteLLM | 100+ provedores de API |
| **Banco Dados** | SQLite | Local, rápido, sem dependências externas |
| **Git** | simple-git | Versionamento cross-platform |
| **Interface** | Terminal | Leve, acessível em todos OS |

### Funcionalidades Principais

| Funcionalidade | Descrição |
|----------------|-----------|
| **Loop Plan→Exec→Verify** | Planejar, executar, verificar resultados |
| **Ferramentas Modulares** | 4 ferramentas com permissões |
| **Contexto SQLite** | Histórico persistente de conversas |
| **Detecção de Modelos** | Qwen, DeepSeek, Code Llama |
| **Interface Terminal** | Comandos `/sair`, `/reset`, `/help`, etc |
| **Segurança** | Aprovação para operações sensíveis |

## 🚀 Como Personalizar

### 1. Mudar Modelo Padrão

Edite `src/types.ts`:

```typescript
this.config = {
  model: 'ollama',
  ollamaModel: 'deepseek-coder',  // Mudar aqui
  ...
};
```

### 2. Ajustar Permissões

Em `src/agent.ts`:

```typescript
sensitiveOperationsRequireApproval: true,  // Falso para auto-aprovar
```

### 3. Adicionar Novo Modelo

Em `src/ai-layer.ts`:

```typescript
const codeModels = [
  'qwen2.5-coder',
  'deepseek-coder',
  'code-llama',
  'meu-modelo-personal',  // Adicionar aqui
];
```

## 📜 Licença

MIT License - Copyright (c) 2026 Alfredo Gomes

## 🆘 Suporte

- **GitHub Issues**: https://github.com/alfredo1995/ia-agent-platform/issues
- **Documentação**: Verifique o arquivo README.md

---

Desenvolvido com ❤️ para a comunidade open source.