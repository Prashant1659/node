import { z } from 'zod';

const userQuerySchema = z.object(
    {
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(10),
        role: z.enum(["user","admin"]).optional(),
        sort: z.enum(["name","-name","email","-email","createdAt","-createdAt"]).optional(),
        name: z.string().trim().min(1).max(50).optional()
    }
)


export {
    userQuerySchema
}