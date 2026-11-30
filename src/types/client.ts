export type ClientStatus = 'lead' | 'active' | 'inactive'

export interface ClientNote {
    id: string;
    content: string;
    createdAt: string;
}

export interface Client {
    id: string;
    name: string;
    email: string;
    phone: string;
    status: ClientStatus;
    company?: string;
    notes?: ClientNote[];
    createdAt: string;
}



export type ClientFormData = Omit<Client, 'id' | 'createdAt' | 'notes'>;