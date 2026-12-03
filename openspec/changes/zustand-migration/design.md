# Design: Zustand Migration

## Architecture Decisions

1. **Dois Stores por Domínio (`useDealsStore` e `useClientsStore`)**
   - Evita um *God Store* único e mantém responsabilidade única.
   - Filtros de UI (`search`, `statusFilter`, `viewMode`) permanecem como `useState` local em `Clients.tsx`.

2. **Sintaxe Curried para TypeScript Estrito**
   - Uso obrigatório de `create<StoreState>()(persist(...))` para inferência correta de tipos com middlewares no TypeScript (`verbatimModuleSyntax: true`).

3. **Migração Incremental**
   - Começar por `useDealsStore` (domínio isolado) e só depois migrar `useClientsStore` componente por componente, garantindo que o app continue compilando e funcionando em cada etapa.
