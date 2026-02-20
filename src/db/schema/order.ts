import { pgTable, serial, varchar, numeric, timestamp, integer } from 'drizzle-orm/pg-core'

export const orders = pgTable('orders', {
    id: serial('id').primaryKey(),
    productId: integer('product_id').notNull(),
    status: varchar('status', { length: 50 }).notNull().default('PENDING'),
    quantity: integer('quantity').notNull(),
    totalPrice: numeric('total_price', { precision: 10, scale: 2 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
})