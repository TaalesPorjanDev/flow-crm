# Tasks: Zustand Migration

## 1. Setup e Store de Negócios (Deals)
- [ ] **Task 1.1**: Instalar `zustand` (`npm install zustand`).
- [ ] **Task 1.2**: Criar `src/stores/useDealsStore.ts` com `persist` (chave `flow-crm:deals`, fallback `INITIAL_DEALS`).
- [ ] **Task 1.3**: Migrar `src/pages/Deals/Deals.tsx` para `useDealsStore` com seletores atômicos, remover `DealsProvider` do `App.tsx` e testar `/negocios`.

## 2. Store de Clientes e Notas
- [ ] **Task 2.1**: Criar `src/stores/useClientsStore.ts` com `persist` (incluindo `addClientNote`).
- [ ] **Task 2.2**: Migrar `Dashboard.tsx` e `ClientForm.tsx` para `useClientsStore` com seletores atômicos.
- [ ] **Task 2.3**: Migrar `ClientNotesModal.tsx`, `KanbanBoard.tsx` e `Clients.tsx` para `useClientsStore` com seletores atômicos.

## 3. Limpeza e Validação Final
- [ ] **Task 3.1**: Remover `ClientsProvider` do `App.tsx` e deletar `src/contexts/DealsContext.tsx` e `src/contexts/ClientsContext.tsx`.
- [ ] **Task 3.2**: Rodar `npx tsc --noEmit` (zero erros) e validar criação, edição, notas, deals e persistência após F5 no navegador.
