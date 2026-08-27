import { z } from 'zod';

const paginationSchema = z.object(
    {
        page: z.number().int().min(1).default(1),
        limit: z.number().int().min(1).max(100).default(10),
        role: z.enum(["user","admin"]).optional(),
    }
)


export {
    paginationSchema
}