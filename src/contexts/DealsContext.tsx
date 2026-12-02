import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { INITIAL_DEALS } from '../mocks/deals.mock';
import type { Deal, DealFormData, DealStage } from '../types/deal';

interface DealsContextData {
  deals: Deal[];
  addDeal: (data: DealFormData) => void;
  moveDealStage: (dealId: string, newStage: DealStage) => void;
  deleteDeal: (dealId: string) => void;
}

const DealsContext = createContext<DealsContextData>({} as DealsContextData);

export function DealsProvider({ children }: { children: ReactNode }) {
  const [deals, setDeals] = useState<Deal[]>(() => {
    try {
      const stored = localStorage.getItem('flow-crm:deals');
      if (stored) {
        const savedDeals = JSON.parse(stored) as Deal[];
        return savedDeals.map((deal) => {
          const initialDeal = INITIAL_DEALS.find(({ id }) => id === deal.id);

          if (initialDeal && deal.clientId === `client-${initialDeal.id}`) {
            return { ...deal, clientId: initialDeal.clientId };
          }

          return deal;
        });
      }
    } catch (error) {
      console.error('Erro ao carregar deals do localStorage', error);
    }

    return INITIAL_DEALS;
  });

  useEffect(() => {
    localStorage.setItem('flow-crm:deals', JSON.stringify(deals));
  }, [deals]);

  function addDeal(data: DealFormData) {
    const newDeal: Deal = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...data,
    };
    setDeals((prev) => [newDeal, ...prev]);
  }

  function moveDealStage(dealId: string, newStage: DealStage) {
    setDeals((prev) =>
      prev.map((deal) =>
        deal.id === dealId ? { ...deal, stage: newStage } : deal
      )
    );
  }

  function deleteDeal(dealId: string) {
    setDeals((prev) => prev.filter((deal) => deal.id !== dealId));
  }

  return (
    <DealsContext.Provider value={{ deals, addDeal, moveDealStage, deleteDeal }}>
      {children}
    </DealsContext.Provider>
  );
}


// eslint-disable-next-line react-refresh/only-export-components
export function useDeals() {
  return useContext(DealsContext);
}
