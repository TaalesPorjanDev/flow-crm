import type { Client } from '../types/client';

export const INITIAL_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Ana Souza',
    email: 'ana.souza@exemplo.com',
    phone: '11987654321',
    status: 'active',
    company: 'Tech Solutions',
    notes: [
      {
        id: 'n1',
        content: 'Reunião de apresentação realizada. Demonstrou interesse no plano Pro.',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'n2',
        content: 'Contrato assinado e pagamento confirmado.',
        createdAt: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Carlos Oliveira',
    email: 'carlos@empresa.com',
    phone: '21988887777',
    status: 'lead',
    company: 'Consultoria Alpha',
    notes: [
      {
        id: 'n3',
        content: 'Contato feito via WhatsApp. Aguardando retorno sobre a proposta.',
        createdAt: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
  },
];