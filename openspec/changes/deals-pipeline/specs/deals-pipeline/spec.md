# Spec: Deals Pipeline

## ADDED Requirements

### Requirement: Deal Domain & Validation
O sistema MUST representar cada negócio com `id`, `title`, `value` (número positivo em R$), `stage` (`prospecting | proposal | negotiation | closed_won | closed_lost`), `clientId` e `createdAt`, validado via Zod (`dealSchema`).

#### Scenario: Validação de negócio inválido
- **WHEN** o usuário tenta criar um negócio com título menor que 3 caracteres, valor `<= 0` ou sem selecionar um cliente
- **THEN** o Zod rejeita o envio e exibe a mensagem de erro correspondente no formulário

### Requirement: Deals Persistence & Context
O sistema MUST gerenciar negócios através do `DealsContext` com persistência automática em `localStorage`.

#### Scenario: Persistência após recarregar a página
- **WHEN** o usuário cria um negócio ou move um negócio de etapa e pressiona F5
- **THEN** os negócios e suas etapas atualizadas continuam carregados do `localStorage`

### Requirement: Deals Kanban & Stage Totals
A página `/negocios` MUST exibir um quadro Kanban com 5 colunas correspondentes às etapas do funil, mostrando a quantidade de negócios e a soma total em R$ formatada (`pt-BR` / `BRL`) no cabeçalho de cada coluna.

#### Scenario: Soma automática por coluna
- **WHEN** existem 2 negócios na coluna "Proposta" nos valores de R$ 5.000,00 e R$ 3.500,00
- **THEN** o cabeçalho da coluna exibe `2` negócios e o total de `R$ 8.500,00`

#### Scenario: Movimentação de etapa
- **WHEN** o usuário altera a etapa de um card no Kanban
- **THEN** o card é movido imediatamente para a nova coluna e os totais em R$ de ambas as colunas são recalculados
