import { Elysia, t } from 'elysia'
import { ok } from '../../shared/http/response'
import { dbPlugin } from '../../plugins/db'
import { orderRepo } from './orders.repo'
import { ordersService } from './orders.service'

export const ordersRoute = new Elysia({ prefix: '/orders' })
    .use(dbPlugin)
    .get('/', async ({ db, query }) => {
        const repo = orderRepo(db);
        const service = ordersService({ repo });
        const orders = await service.getAllOrders(query as any)
        return ok(orders)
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
    .patch('/:id', async ({ db, params, body }) => {
        const repo = orderRepo(db);
        const service = ordersService({ repo });
        const order = await service.updateOrder(params.id, body)
        console.log("Updated order:", order);
        return ok(order)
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
        const repo = orderRepo(db);
        const service = ordersService({ repo });
        const order = await service.deleteOrder(params.id)
        return ok(order);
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