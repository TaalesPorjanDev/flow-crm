# Design: Client Notes Modal & Kanban Integration

## Context
Ver `proposal.md` para motivação e `specs/client-notes/spec.md` para requisitos de comportamento.
Atualmente, o domínio `Client` já possui a estrutura `notes?: ClientNote[]` em `src/types/client.ts` e a operação `addClientNote(clientId, content)` no `ClientsContext.tsx`. Falta a camada de validação com Zod, o componente de UI do modal com timeline e a conexão com os pontos de entrada (`KanbanBoard` e tabela `Clients`).

## Goals / Non-Goals

**Goals:**
- Criar o componente isolado `ClientNotesModal` com CSS Modules e acessibilidade básica (fechar com ESC, clique no overlay e bloqueio de propagação interna).
- Criar schema de validação com Zod (`clientNoteSchema`) garantindo texto mínimo sem espaços vazios.
- Integrar gatilho nos cards do `KanbanBoard` e na linha da tabela de `Clients`.
- Manter o estado do cliente sincronizado e reativo após a inserção da nota.

**Non-Goals:**
- Edição ou exclusão individual de notas já registradas (histórico imutável de CRM).
- Rich text editor ou upload de anexos nas anotações (apenas texto plano).
- Suporte a múltiplos autores/usuários no registro da nota (escopo single-user local).

## Decisions

### 1. Schema Zod Dedicado para Anotação
- **Decisão**: Criar `clientNoteSchema = z.object({ content: z.string().trim().min(1, 'A anotação não pode ficar vazia') })`.
- **Alternativa Considerada**: Validar apenas via `if (text.trim() === '')` no handler.
- **Motivação**: Seguir a diretriz do projeto de validação em tempo de execução orientada a schema, padronizando mensagens de erro.

### 2. Estado do Modal Centralizado na Página Hospedeira
- **Decisão**: A página (ex: `Clients.tsx`) mantém o estado `selectedClientForNotes: Client | null`. Quando diferente de `null`, o modal renderiza. O `KanbanBoard` recebe um callback `onOpenNotes: (client: Client) => void`.
- **Alternativa Considerada**: Cada card do Kanban ter seu próprio modal interno.
- **Motivação**: Evita renderizar dezenas de instâncias de modais ocultos no DOM, melhorando a performance e simplificando o gerenciamento de foco e z-index.

### 3. CSS Modules com Design Tokens
- **Decisão**: Timeline vertical construída com pseudo-elementos (`::before`) conectando os nós com `var(--color-border)` e nó em `var(--color-primary)`.
- **Motivação**: Respeitar a regra de 100% CSS Modules e tokens globais sem bibliotecas externas de UI.

## Risks / Trade-offs

- **[Risco: Dessincronização do cliente selecionado no modal]** → *Mitigação*: No modal, buscar os dados mais atualizados do cliente diretamente do `clients` do `ClientsContext` pelo `clientId` ou atualizar a referência do cliente ao submeter a nota.
- **[Trade-off: Acessibilidade de foco em modais simples]** → *Mitigação*: Utilizar `tabIndex={-1}` no container do modal e listener para tecla `Escape` no `useEffect`.
