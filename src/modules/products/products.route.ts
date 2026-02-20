import { Elysia, t } from 'elysia'
import { ok } from '../../shared/http/response'
import { dbPlugin } from '../../plugins/db'
import { productRepo } from './products.repo'
import { productsService } from './products.service'
import { id } from 'zod/v4/locales'

export const productsRoute = new Elysia({ prefix: '/products' })
    .use(dbPlugin)
    .get('/', async ({ db, query }) => {
        const repo = productRepo(db);
        const service = productsService({ repo });
        const products = await service.getAllProducts(query as any)
        return ok(products)
    },
        {
            query: t.Object({
                search: t.Optional(t.String()),
                limit: t.Number({
                    error() {
                        return 'Limit must be a number';
                    }
                }),
                page: t.Number({
                    error() {
                        return 'Page must be a number';
                    }
                })
            })
        }
    )
    .get('/:id', async ({ db, params }) => {
        const repo = productRepo(db);
        const service = productsService({ repo });
        const product = await service.getProductById(params.id)
        return ok(product)
    },
        {
            params: t.Object({
                id: t.Number({
                    error() {
                        return 'ID must be a number';
                    }
                })
            })
        })
    .patch('/:id', async ({ db, params, body }) => {
        const repo = productRepo(db);
        const service = productsService({ repo });
        const product = await service.updateProduct(params.id, body)
        console.log("Updated product:", product);
        return ok(product)
    },
        {
            params: t.Object({
                id: t.Number({
                    error() {
                        return 'ID must be a number';
                    }
                })
            }),
            body: t.Object({
                name: t.Optional(t.String()),
                description: t.Optional(t.String()),
                price: t.Optional(t.Number({
                    error() {
                        return 'Price must be a number';
                    }
                }))
            })
        })
    .delete('/:id', async ({ db, params }) => {
        const repo = productRepo(db);
        const service = productsService({ repo });
        const product = await service.deleteProduct(params.id)
        return ok(product);
    },
        {
            params: t.Object({
                id: t.Number({
                    error() {
                        return 'ID must be a number';
                    }
                })
            })
        })