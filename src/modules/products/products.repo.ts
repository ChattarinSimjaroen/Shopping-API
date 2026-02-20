import { DB } from "../../db";
import { products } from "../../db/schema";
import { and, sql, eq } from "drizzle-orm";

export const productRepo = (db: DB) => ({
    async findAll(params: { page: number; limit: number; search?: string }) {
        const offset = (params.page - 1) * params.limit;
        const where = params.search ? and(sql`(${products.name} ILIKE ${'%' + params.search + '%'})`) : undefined;

        const rows = await db.select().from(products)
            .where(where)
            .limit(params.limit)
            .offset(offset);

        const totalRows = await db.select({ count: sql`COUNT(*)` }).from(products)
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
        console.log("Finding product by id:", id);
        return db.select().from(products).where(eq(products.id, id)).then(([product]) => product);
    },

    async create(product: any) {
        return db.insert(products).values(product).returning();
    },

    async update(id: number, product: any) {
        return db.update(products).set(product).where(eq(products.id, id)).returning();
    },

    async delete(id: number) {
        return db.delete(products).where(eq(products.id, id)).returning();
    }
})

export type ProductRepo = ReturnType<typeof productRepo>;