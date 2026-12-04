import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { INITIAL_DEALS } from '../mocks/deals.mock';
import type { Deal, DealFormData, DealStage } from '../types/deal';

interface DealsState {
  deals: Deal[];
  addDeal: (data: DealFormData) => void;
  moveDealStage: (dealId: string, newStage: DealStage) => void;
  deleteDeal: (dealId: string) => void;
}

function isDeal(value: unknown): value is Deal {
  if (typeof value !== 'object' || value === null) return false;

  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'value' in value &&
    typeof value.value === 'number' &&
    'stage' in value &&
    (value.stage === 'prospecting' ||
      value.stage === 'proposal' ||
      value.stage === 'negotiation' ||
      value.stage === 'closed_won' ||
      value.stage === 'closed_lost') &&
    'clientId' in value &&
    typeof value.clientId === 'string' &&
    'createdAt' in value &&
    typeof value.createdAt === 'string'
  );
}

function isDealArray(value: unknown): value is Deal[] {
  return Array.isArray(value) && value.every(isDeal);
}

const dealsStorage = createJSONStorage<DealsState>(() => ({
  getItem: (name) => {
    const storedValue = localStorage.getItem(name);
    if (storedValue === null) return null;

    const parsedValue: unknown = JSON.parse(storedValue);
    if (!Array.isArray(parsedValue)) return storedValue;
    if (!isDealArray(parsedValue)) {
      throw new Error('Legacy deals data has an invalid format.');
    }

    return JSON.stringify({ state: { deals: parsedValue }, version: 0 });
  },
  setItem: (name, value) => localStorage.setItem(name, value),
  removeItem: (name) => localStorage.removeItem(name),
}));

export const useDealsStore = create<DealsState>()(
  persist(
    (set) => ({
      deals: INITIAL_DEALS,
      addDeal: (data) =>
        set((state) => {
          const newDeal: Deal = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...data,
          };

          return { deals: [newDeal, ...state.deals] };
        }),
      moveDealStage: (dealId, newStage) =>
        set((state) => ({
          deals: state.deals.map((deal) =>
            deal.id === dealId ? { ...deal, stage: newStage } : deal,
          ),
        })),
      deleteDeal: (dealId) =>
        set((state) => ({
          deals: state.deals.filter((deal) => deal.id !== dealId),
        })),
    }),
    {
      name: 'flow-crm:deals',
      storage: dealsStorage,
    },
  ),
);
