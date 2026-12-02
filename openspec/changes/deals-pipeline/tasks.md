# Tasks: Deals Pipeline

## 1. Domínio e Validação
- [ ] **Task 1.1**: Criar `src/types/deal.ts` com `DealStage`, `Deal` e `DealFormData` (`Omit<Deal, 'id' | 'createdAt'>`).
- [ ] **Task 1.2**: Criar `src/types/schemas/deal.schema.ts` com `dealSchema` (Zod) e exportar `DealSchema`.

## 2. Estado Global e Mocks
- [ ] **Task 2.1**: Criar `src/mocks/deals.mock.ts` com 3 ou 4 negócios iniciais vinculados aos IDs dos clientes do `clients.mock.ts`.
- [x] **Task 2.2**: Criar `src/contexts/DealsContext.tsx` com `addDeal`, `moveDealStage`, `deleteDeal` e persistência em `localStorage`, e envolver o `App` com `DealsProvider`.

## 3. Interface e Navegação
- [x] **Task 3.1**: Criar `src/pages/Deals/Deals.module.css` e `src/pages/Deals/Deals.tsx` (Kanban com soma em R$ por coluna + formulário/modal para novo negócio).
- [x] **Task 3.2**: Registrar a rota `/negocios` em `src/routes/index.tsx` e adicionar o link **Negócios** (ícone `Briefcase`) em `src/components/Layout/Layout.tsx`.
- [ ] **Task 3.3**: Validar no navegador: criar negócio, mover etapa, conferir soma em R$ e persistência após F5.
