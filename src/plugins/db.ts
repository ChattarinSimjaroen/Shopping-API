import { Elysia } from 'elysia'
import { db, pool } from '../db'

export const dbPlugin = new Elysia({ name: 'db' })
  .decorate('db', db)
  .onStart(async () => {
    await pool.connect()
    console.log('Database connected')
  })
  .onStop(async () => {
    await pool.end()
  })
