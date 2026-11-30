# Tasks: Implementação de ClientNotesModal e Integração com Kanban

## 1. Schemas e Validação com Zod

- [ ] 1.1 Criar o schema `clientNoteSchema` com Zod (exigindo texto não vazio após trim) e inferir o tipo `ClientNoteFormData` em `src/schemas/client.schema.ts`. Verificar que o TypeScript compila sem erros.

## 2. Componente de UI e Estilização (CSS Modules)

- [ ] 2.1 Criar o arquivo `src/components/ClientNotesModal/ClientNotesModal.module.css` com classes de overlay, modal, header, noteForm, timeline, timelineDot, timelineDate e timelineContent consumindo design tokens de `tokens.css`.
- [ ] 2.2 Criar o componente `src/components/ClientNotesModal/ClientNotesModal.tsx` com formulário validado pelo Zod, renderização da lista cronológica inversa de notas (`client.notes`), fechar com tecla ESC e backdrop com `stopPropagation`. Verificar tipagem e ausência de warnings.

## 3. Integração no Kanban e Tabela de Clientes

- [ ] 3.1 Atualizar `src/components/KanbanBoard/KanbanBoard.tsx` para adicionar prop `onOpenNotes: (client: Client) => void` e incluir o botão de atalho `💬` na barra de ações de cada card. Verificar visualização dos cards.
- [ ] 3.2 Atualizar `src/pages/Clients/Clients.tsx` adicionando o estado `selectedClientForNotes: Client | null`, passando o callback para o `KanbanBoard` e incluindo ação de notas na tabela. Verificar abertura e fechamento do modal em ambas as visões.
- [ ] 3.3 Conectar a submissão de novas notas ao método `addClientNote` de `ClientsContext` e verificar se a nova anotação aparece imediatamente na timeline e persiste no `localStorage` após F5.
