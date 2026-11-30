# Proposal: Client Notes Modal e Integração com Kanban

## Why
No fluxo diário de um CRM, vendedores e gestores precisam registrar interações, atas de reuniões e follow-ups diretamente nos cards do pipeline de vendas sem atrito. Atualmente, a gestão de anotações ainda não possui uma interface integrada e acessível a partir do `KanbanBoard` e da listagem principal, limitando o acompanhamento do ciclo de vida dos clientes e leads.

## What Changes
- Criação do componente `ClientNotesModal` com visualização de timeline vertical de anotações e formulário de novo registro.
- Validação do registro de anotações com schema Zod (`clientNoteSchema`) integrado ao fluxo do formulário.
- Integração do botão de anotações nos cards do `KanbanBoard` (e tabela `Clients`), disparando o modal para o cliente selecionado.
- Conexão direta com o `ClientsContext` através da ação `addClientNote(clientId, content)`.
- Estilização completa do modal e timeline com CSS Modules (`ClientNotesModal.module.css`), backdrop escurecido com blur e foco acessível.

## Capabilities

### New Capabilities
- `client-notes`: Gerenciamento e visualização em linha do tempo de notas de clientes com validação e persistência local.

### Modified Capabilities
*(Nenhuma especificação prévia existente)*

## Impact
- **Tipos & Schemas:** Adição do schema Zod para notas em `src/schemas/client.schema.ts` (ou `clientNote.schema.ts`).
- **Componentes:** Novo componente `src/components/ClientNotesModal/` e atualização do `src/components/KanbanBoard/KanbanBoard.tsx` e `src/pages/Clients/Clients.tsx`.
- **Contexto:** Consumo da função `addClientNote` já presente na interface de `src/contexts/ClientsContext.tsx`.
