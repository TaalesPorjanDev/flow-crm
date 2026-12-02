import type { Deal } from '../types/deal';

export const INITIAL_DEALS: Deal[] = [{
    id: '1',
    title: "Implantação Flow Pro",
    value: 10000,
    stage: "prospecting",
    clientId: "1",
    createdAt: new Date().toISOString()
}]
    