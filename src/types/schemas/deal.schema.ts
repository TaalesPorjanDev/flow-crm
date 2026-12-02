import z from 'zod';

export const dealStageSchema = z.enum(['prospecting', 'proposal', 'negotiation', 'closed_won', 'closed_lost']);

export const dealSchema = z.object({
    title: z.string().trim().min(3, {message: 'Titulo precisa ter no mínimo 3 caracteres'}).max(100, {message: 'Titulo precisa ter no máximo 100 caracteres'}),
    value: z.number().positive({message: 'Valor precisa ser um número positivo'}),
    stage: dealStageSchema,
    clientId: z.string().min(1,{message: 'Selecione um cliente'}),
})

export type DealSchema = z.infer<typeof dealSchema>;