import {z} from 'zod';

const Env = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']),
    PORT: z.coerce.number().default(3000),
    DATABASE_URL: z.string(),
});

export type AppEnv = z.infer<typeof Env>;
export const env: AppEnv = Env.parse(process.env);