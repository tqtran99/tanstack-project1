import { drizzle } from 'drizzle-orm/node-mssql'
import sql from 'mssql/msnodesqlv8'
import * as schema from './schema'

export const db = drizzle({
  client: sql,
  connection: process.env.DATABASE_URL!,
  schema,
} as any)