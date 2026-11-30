# ⚡ Flow CRM — Estudo de Caso de Refatoração & Arquitetura Frontend

> **Status do Projeto:** Em produção / Evolução contínua  
> **Objetivo:** Transformar uma base de código legada em um CRM modular, escalável e de alto desempenho, aplicando princípios de Clean Architecture, Type Safety e Design Systems desacoplados.

---

## 🧭 1. Contexto & O Desafio da Refatoração

O projeto nasceu originalmente como uma ferramenta de ordens de serviço (`service-flow`). Ao assumir a evolução da base de código, identificou-se uma oportunidade de transformá-lo em um **CRM de Gestão de Clientes e Pipeline de Vendas**, resolvendo problemas estruturais comuns em aplicações legadas:

### O Diagnóstico Inicial (Code Smells do Legado):
- **Acoplamento de Estilo:** Dependência do Tailwind CSS v4 com strings utilitárias repetidas em múltiplos arquivos (duplicação de CSS e baixa manutenibilidade).
- **Entidades de Negócio Mal Modeladas:** O conceito de "Cliente" era apenas uma `string` solta dentro de um chamado, sem identidade própria no domínio.
- **Race Conditions e Inconsistência de Estado:** O `localStorage` era lido e gravado através de múltiplos `useEffect` concorrentes, gerando piscadas na tela (*flashes*) e risco de sobrescrita acidental de dados.

---

## 🏛️ 2. Architecture Decision Records (ADRs)

Toda escolha técnica possui prós e contras. Abaixo estão as decisões arquiteturais fundamentais tomadas durante o ciclo de engenharia deste projeto:

### ADR 01: CSS Modules & Design Tokens vs. Tailwind CSS / CSS-in-JS
* **Decisão:** Remover o Tailwind e adotar **CSS Modules puro** combinado com **CSS Custom Properties (`tokens.css`)**.
* **Motivação:** 
  - CSS-in-JS (Styled Components / Emotion) adiciona sobrecarga desnecessária de runtime e peso ao bundle.
  - O Tailwind gera dependência de sintaxe proprietária e polui o JSX com classes utilitárias gigantescas.
  - CSS Modules oferece **escopo 100% local** (hashes únicos gerados em tempo de compilação pelo Vite), sem risco de vazamento de estilo (*style leakage*).
* **Trade-off:** Escreve-se um pouco mais de código em arquivos `.module.css` separados, mas ganha-se total controle de arquitetura, separação de responsabilidades e desacoplamento de frameworks.

### ADR 02: Validação com Zod + React Hook Form (Uncontrolled Inputs)
* **Decisão:** Adotar formulários não-controlados com `react-hook-form` e validação de schema em tempo de execução com `zod`.
* **Motivação:**
  - Em formulários controlados tradicionais (`useState` para cada campo), cada tecla digitada dispara uma nova renderização de todo o formulário.
  - O React Hook Form utiliza *Refs* nativas, isolando a re-renderização exclusivamente no campo que sofreu interação.
  - O Zod atua como o validador estrito de regras de negócio (e-mail corporativo, máscaras de telefone, tamanho mínimo) com tipagem inferida (`z.infer`), eliminando a necessidade de duplicar interfaces TypeScript manualmente (princípio DRY).

### ADR 03: Arquitetura de Estado Resiliente (Lazy Initial State & Imutabilidade)
* **Decisão:** Inicialização de estado síncrona via função preguiçosa no `useState(() => { ... })` protegida com `try/catch`.
* **Motivação:**
  - Evitar a armadilha do `useEffect` de carga inicial que causa renderização vazia seguida de re-renderização com dados.
  - Proteção contra quebra fatal da aplicação: se o `localStorage` contiver um JSON corrompido ou o usuário estiver em modo anônimo estrito, o `try/catch` captura o erro e faz um fallback gracioso para os dados simulados (`INITIAL_CLIENTS`), sem tela branca.

### ADR 04: Exportação Nativa de Relatórios (Web API Blobs)
* **Decisão:** Implementação de exportação para CSV utilizando JavaScript puro, sem bibliotecas pesadas de terceiros (como `xlsx` ou `papaparse`).
* **Motivação:**
  - Economia de mais de 100kB no tamanho final do bundle.
  - Injeção de Byte Order Mark (`\uFEFF`) para forçar o Microsoft Excel a reconhecer a codificação UTF-8 (evitando caracteres corrompidos em acentuações como "ç", "ã", "é").
  - O relatório exporta dinamicamente **apenas os dados visíveis no momento**, respeitando os filtros e buscas ativos na interface.

---

## 📐 3. Padrões de Projeto & Boas Práticas Aplicadas

| Padrão / Princípio | Onde foi aplicado | Benefício para a Engenharia |
| :--- | :--- | :--- |
| **Lookup Table (Dicionário)** | `StatusBadge.tsx` e `KanbanBoard.tsx` | Substituição de múltiplos `if/else` e `switch` por mapeamento O(1) tipado com `Record<ClientStatus, string>`. |
| **Single Source of Truth** | `ClientsContext.tsx` | Todos os componentes (Tabela, Kanban, Dashboard e Exportação CSV) consomem o mesmo estado imutável. |
| **Early Return (Guard Clauses)** | `exportCsv.ts` e validações de rotas | Redução da complexidade ciclomática e prevenção de processamento desnecessário. |
| **Memoization (`useMemo`)** | Filtragem em `Clients.tsx` | Evita recálculos de busca e filtragem da lista em renderizações que não alteram os critérios. |
| **Semantic HTML & A11y** | `Input.tsx` e `Layout.tsx` | Associação automática de `<label htmlFor>` com `useId()`, tags semânticas (`aside`, `main`, `header`, `table`) para leitores de tela. |

---

## 🗂️ 4. Arquitetura Modular de Pastas

A estrutura segue o princípio de separação entre **Design System Primitivo**, **Domínio de Negócio** e **Camada de Orquestração**:

```text
src/
├── components/
│   ├── KanbanBoard/       # Módulo do Pipeline visual de vendas (Cards e Colunas)
│   ├── Layout/            # Shell da aplicação (Sidebar semântica + Outlet)
│   ├── StatusBadge/       # Componente atômico para status do CRM
│   └── ui/                # Design System base (Button, Input com suporte a A11y)
├── contexts/              # Camada de Estado Global e Persistência (ClientsContext)
├── mocks/                 # Seed de dados para inicialização e testes (Clean decoupling)
├── pages/
│   ├── ClientForm/        # Formulário unificado (Criação e Edição sob mesma casca)
│   ├── Clients/           # Visão de gerenciamento (Filtros, Busca, Tabela e Kanban)
│   └── Dashboard/         # Visão executiva com métricas (KPIs) calculadas em tempo real
├── routes/                # Configuração declarativa de rotas via React Router
├── styles/
│   ├── global.css         # Reset CSS moderno e regras base
│   └── tokens.css         # Design Tokens (Custom Properties para cores, espaços e raios)
├── types/                 # Contratos estáticos do TypeScript
│   └── client.ts          # Entidade Client e derivações (ClientFormData com Omit)
├── schemas/               # Validação em runtime via Zod
└── utils/                 # Utilitários puros desacoplados (exportCsv)
```

---

## 📊 5. Funcionalidades de Negócio em Destaque

1. **Pipeline de Vendas em Kanban:**
   - Visualização por estágios (`Leads em Prospecção`, `Clientes Ativos`, `Inativos`).
   - Movimentação imediata de cliente entre estágios diretamente pelo card.
2. **Dashboard com Métricas em Tempo Real:**
   - Contadores reativos derivados automaticamente do estado (Total, Ativos, Leads, Inativos).
   - Listagem dos clientes mais recentes cadastrados.
3. **Alternador de Visão (Tabela vs. Kanban):**
   - Transição fluida entre visualização analítica (tabela com ações) e visualização operacional (cards).
4. **Relatórios CSV com Filtros Dinâmicos:**
   - Download imediato da base filtrada sem roundtrip de rede.

---

## 🚀 6. Como Executar o Projeto Localmente

```bash
# 1. Clonar o repositório
git clone https://github.com/SEU-USUARIO/service-flow.git

# 2. Entrar no diretório
cd service-flow

# 3. Instalar dependências
npm install

# 4. Executar em modo de desenvolvimento
npm run dev
```

Acesse em: `http://localhost:5173`