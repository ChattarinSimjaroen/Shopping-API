import { DB } from "../../db";
import { orders, products } from "../../db/schema";
import { and, sql, eq, or } from "drizzle-orm";

export const orderRepo = (db: DB) => ({
    async findAll(params: { page: number; limit: number; search?: string }) {
        const offset = (params.page - 1) * params.limit;
        const where = params.search ? and(sql`(${orders.status} ILIKE ${'%' + params.search + '%'})`) : undefined;

        const rows = await db.select().from(orders)
            .where(where)
            .limit(params.limit)
            .offset(offset);

        const totalRows = await db.select({ count: sql`COUNT(*)` }).from(orders)
            .then(([{ count }]) => Number(count));

        return {
            data: rows,
            meta: {
                page: params.page,
                limit: params.limit,
                totalRows,
                totalPages: Math.ceil(totalRows / params.limit)
            }
        };
    },

    async findById(id: number) {
        return db.select().from(orders).where(eq(orders.id, id)).then(([order]) => order);
    },

    async create(order: any) {
        return db.insert(orders).values(order).returning();
    },

    async update(id: number, order: any) {
        return db.update(orders).set(order).where(eq(orders.id, id)).returning();
    },

    async delete(id: number) {
        return db.delete(orders).where(eq(orders.id, id)).returning();
    }
})

export type OrderRepo = ReturnType<typeof orderRepo>;