# Spec: Zustand State Migration

## ADDED Requirements

### Requirement: Domain-Separated Zustand Stores with Persist
O sistema MUST gerenciar negócios em `useDealsStore` e clientes/notas em `useClientsStore`, ambos utilizando o middleware `persist` do Zustand com tipagem estrita (`create<State>()(persist(...))`).

#### Scenario: Persistência preservada após F5
- **WHEN** o usuário cria um cliente, adiciona uma nota ou move um negócio de etapa e recarrega a página (F5)
- **THEN** o estado hidratado pelo middleware `persist` mantém todas as alterações salvas no `localStorage`

### Requirement: Atomic Selectors
Os componentes consumidores MUST utilizar seletores atômicos (ex: `useClientsStore((s) => s.addClientNote)`) em vez de assinar o store inteiro, evitando re-renders desnecessários no Kanban e na Tabela.

#### Scenario: Validação Zod mantida na borda
- **WHEN** o usuário submete formulários de cliente, nota ou negócio
- **THEN** os schemas Zod existentes continuam validando os dados antes de invocar as actions dos stores
