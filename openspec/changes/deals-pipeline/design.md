# Design: Deals Pipeline

## Architecture Decisions

1. **Separação de Contextos (`DealsContext` vs `ClientsContext`)**
   - `DealsContext` gerencia exclusivamente negócios (`Deal[]`), mantendo responsabilidade única e evitando re-renderizações desnecessárias na lista de clientes.
   - O vínculo com o cliente é feito por `clientId`, resolvendo o nome do cliente na UI via `clients.find(c => c.id === deal.clientId)`.

2. **Formatação Monetária Nativa**
   - Uso de `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })` sem dependências externas.

3. **Estilização**
   - 100% CSS Modules seguindo os tokens existentes em `src/styles/tokens.css`, ícones via `lucide-react` e zero inline styles.
