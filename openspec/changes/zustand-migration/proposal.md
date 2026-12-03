# Proposal: Migração de Context API para Zustand

## Why
Atualmente o estado global do Flow CRM (`ClientsContext` e `DealsContext`) usa React Context API com persistência manual no `localStorage` (`useState` + `useEffect`). Isso causa re-renders desnecessários em todos os consumidores sempre que qualquer dado muda (por exemplo, adicionar uma nota re-renderiza componentes que só precisavam da action).

## What Changes
- Instalação do `zustand` e criação de dois stores separados por domínio:
  - `src/stores/useDealsStore.ts`
  - `src/stores/useClientsStore.ts` (mantendo `notes` dentro de `Client` e `addClientNote`)
- Substituição da persistência manual pelo middleware `persist` do Zustand, preservando as mesmas chaves do `localStorage`.
- Migração dos consumidores (`Deals.tsx`, `Dashboard.tsx`, `ClientForm.tsx`, `ClientNotesModal.tsx`, `KanbanBoard.tsx`, `Clients.tsx`) para **seletores atômicos** (`useStore((s) => s.campo)`).
- Remoção de `DealsProvider`, `ClientsProvider` e dos arquivos `src/contexts/DealsContext.tsx` e `src/contexts/ClientsContext.tsx`.

## Impact
- **Nenhuma mudança visual ou de regra de negócio**: schemas do Zod (`clientSchema`, `clientNoteSchema`, `dealSchema`) e filtros locais em `Clients.tsx` permanecem intactos.
- Redução de re-renders e código mais limpo sem *Provider Hell* no `App.tsx`.
