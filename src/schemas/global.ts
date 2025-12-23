import { z } from 'zod';

export const QuerySchema = z.object({
    search: z.string().optional().default(''),
    pageNumber: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(10)
});