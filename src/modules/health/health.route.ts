import {Elysia} from 'elysia'
import { ok } from '../../shared/http/response'

export const healthRoute = new Elysia({ prefix: '/health' })
    .get('/', () => ok({ status: 'Shopping API is running', timestamp: new Date().toISOString() }))