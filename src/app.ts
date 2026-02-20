import { Elysia } from 'elysia'
import { errorPlugin } from './plugins/error'
import { healthRoute } from './modules/health/health.route'
import { productsRoute } from './modules/products/products.route'

export const buildApp = () => {
    const api = new Elysia({ prefix: '/api' })
        .use(productsRoute)

    return new Elysia()
        .use(errorPlugin)
        .use(healthRoute)
        .use(api)
}