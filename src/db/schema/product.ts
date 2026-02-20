import { pgTable, serial, text, numeric, timestamp, varchar, index, uniqueIndex } from 'drizzle-orm/pg-core'

export const products = pgTable('products', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    description: text('description').notNull(),
    brand: varchar('brand', { length: 50 }).notNull(),
    category: varchar('category', { length: 50 }).notNull(),
    thumbnail: text('thumbnail').notNull(),
    isActive: text('is_active').default('true').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().$onUpdate(() => new Date()),
}, (t) => [
    index('product_category_idx').on(t.category),
])

export const productVariants = pgTable('product_variants', {
    id: serial('id').primaryKey(),
    productId: text('product_id').notNull(),
    thumbnail: text('thumbnail').notNull(),
    sku: varchar('sku', { length: 50 }).notNull(),
    color: varchar('color', { length: 20 }).notNull(),
    size: varchar('size', { length: 20 }).notNull(),
    price: numeric('price', { precision: 10, scale: 2 }).notNull(),
    stock: text('stock').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().$onUpdate(() => new Date()),
}, (t) => [
    index('variant_product_id_idx').on(t.productId),
    uniqueIndex('variant_sku_uq').on(t.sku),
])