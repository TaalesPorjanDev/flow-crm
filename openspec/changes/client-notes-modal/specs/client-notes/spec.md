# Spec Delta: client-notes

## Purpose

Permite aos usuários visualizar o histórico de anotações em linha do tempo e adicionar novos apontamentos para clientes diretamente da interface operacional.

## ADDED Requirements

### Requirement: Exibição da Linha do Tempo de Anotações
O sistema SHALL exibir o modal de anotações contendo a linha do tempo cronológica inversa (mais recente no topo) quando acionado para um cliente específico.

#### Scenario: Abertura do modal com anotações existentes
- **WHEN** o usuário clica na ação de anotações de um cliente que possui histórico
- **THEN** o modal abre exibindo o nome do cliente, empresa e a lista de anotações ordenadas com data e conteúdo

#### Scenario: Abertura do modal sem anotações
- **WHEN** o usuário clica na ação de anotações de um cliente sem histórico
- **THEN** o modal abre exibindo uma mensagem de estado vazio informando que não há anotações cadastradas

### Requirement: Registro e Validação de Nova Anotação
O sistema SHALL validar e persistir uma nova anotação vinculada ao cliente utilizando Zod e o Contexto de Clientes.

#### Scenario: Submissão de anotação válida
- **WHEN** o usuário preenche o campo de texto com conteúdo válido e submete o formulário
- **THEN** a nova anotação é adicionada no topo da timeline, o campo de texto é limpo e a persistência é atualizada

#### Scenario: Submissão de anotação vazia ou inválida
- **WHEN** o usuário tenta submeter o formulário com texto em branco ou contendo apenas espaços
- **THEN** o sistema bloqueia o envio e exibe mensagem de validação sem alterar o estado do cliente

### Requirement: Integração Operacional no Kanban e Tabela
O sistema SHALL disponibilizar ponto de acesso ao modal de anotações diretamente nos cards do KanbanBoard e nas ações da tabela de clientes.

#### Scenario: Acesso a partir do card do Kanban
- **WHEN** o usuário clica no botão de notas dentro de um card do Kanban
- **THEN** o modal é aberto associado exatamente ao cliente daquele card
