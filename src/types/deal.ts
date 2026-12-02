export type DealStage = 'prospecting' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';

export interface Deal {
    id: string;
    title: string;
    value: number;
    stage: DealStage;
    clientId: string;
    createdAt: string;
}

export type DealFormData = Omit<Deal, 'id' | 'createdAt'>;