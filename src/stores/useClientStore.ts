import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_CLIENTS } from '../mocks/clients.mock';
import type { Client, ClientFormData, ClientNote } from '../types/client';

interface ClientsState {
  clients: Client[];
  addClient: (data: ClientFormData) => void;
  updateClient: (id: string, data: ClientFormData) => void;
  deleteClient: (id: string) => void;
  addClientNote: (clientId: string, content: string) => void;
}

export const useClientStore = create<ClientsState>()(
  persist(
    (set) => ({
      clients: INITIAL_CLIENTS,
      addClient: (data) =>
        set((state) => {
          const newClient: Client = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...data,
            notes: [],
          };

          return { clients: [newClient, ...state.clients] };
        }),
      updateClient: (id, data) =>
        set((state) => ({
          clients: state.clients.map((client) =>
            client.id === id ? { ...client, ...data } : client,
          ),
        })),
      deleteClient: (id) =>
        set((state) => ({
          clients: state.clients.filter((client) => client.id !== id),
        })),
      addClientNote: (clientId, content) =>
        set((state) => {
          const newNote: ClientNote = {
            id: crypto.randomUUID(),
            content,
            createdAt: new Date().toISOString(),
          };

          return {
            clients: state.clients.map((client) =>
              client.id === clientId
                ? { ...client, notes: [newNote, ...(client.notes || [])] }
                : client,
            ),
          };
        }),
    }),
    { name: 'flow-crm:clients' },
  ),
);
