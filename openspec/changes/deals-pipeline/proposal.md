# Proposal: Pipeline de Negócios (Deals)

## Why
Atualmente o Flow CRM gerencia apenas contatos (`Client`) com status simples (`lead`, `active`, `inactive`). Em um CRM real, um mesmo cliente pode ter múltiplas oportunidades comerciais simultâneas, cada uma com um valor financeiro estimado (R$) e uma etapa específica no funil de vendas.

## What Changes
- Novo domínio `Deal` (`src/types/deal.ts`) com relacionamento por `clientId`, valor em R$ e etapas de funil (`prospecting`, `proposal`, `negotiation`, `closed_won`, `closed_lost`).
- Novo schema Zod `dealSchema` (`src/types/schemas/deal.schema.ts`) para validação de criação/edição de negócios.
- Novo contexto `DealsContext` (`src/contexts/DealsContext.tsx`) com CRUD, movimentação de etapa e persistência em `localStorage`.
- Nova página `/negocios` com Kanban de Negócios exibindo a contagem e a soma total em R$ no cabeçalho de cada coluna, além de formulário/modal para criar novos negócios vinculados a clientes existentes.
- Novo item **Negócios** na sidebar (`Layout.tsx`) com ícone `Briefcase` do `lucide-react`.

## Impact
- **Não quebra** nenhuma funcionalidade existente de Clientes, Dashboard ou `ClientNotesModal`.
- Adiciona nova rota `/negocios` e novo Provider `DealsProvider` envolvendo a aplicação.
