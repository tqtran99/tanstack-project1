import { mssqlTable, int, nvarchar, decimal, text } from 'drizzle-orm/mssql-core'

export const users = mssqlTable('users', {
  id: int().identity().primaryKey(),
  name: nvarchar({ length: 255 }).notNull(),
})



export const Houses = mssqlTable('Houses', {
  HouseID: int('HouseID').primaryKey().identity(),
  Address: nvarchar('Address', { length: 255 }).notNull(),
  Country: nvarchar('Country', { length: 100 }).notNull(),
  Description: text('Description'),
  Photo: nvarchar('Photo', { length: 100 }),
})
