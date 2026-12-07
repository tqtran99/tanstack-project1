import { createServerFn } from '@tanstack/react-start';
import { createRequire } from 'node:module';

export type HouseRow = {
  HouseID: number;
  Address: string;
  Country: string;
  Description: string;
  Photo: string;
};

const DEFAULT_CONN_STR =
  'Server=(localdb)\\MSSQLLocalDB;Database=ReactFundamental;Trusted_Connection=Yes;Driver={ODBC Driver 17 for SQL Server};';

export const getHousesFn = createServerFn({ method: 'GET' }).handler(
  async (): Promise<HouseRow[]> => {
    const connStr = process.env.DATABASE_URL || DEFAULT_CONN_STR;
    const require = createRequire(import.meta.url);
    const msnodesql = require('msnodesqlv8');

    return await new Promise<HouseRow[]>((resolve, reject) => {
      const sqlQuery =
        'SELECT HouseID, Address, Country, Description, Photo FROM dbo.Houses';

      msnodesql.query(connStr, sqlQuery, (err: unknown, rows: unknown) => {
        if (err) {
          const message =
            err instanceof Error ? err.message : String(err);
          reject(new Error(message));
          return;
        }

        const list = Array.isArray(rows) ? rows : [];
        const mapped: HouseRow[] = list.map((r: Record<string, unknown>) => ({
          HouseID: Number(r.HouseID ?? 0),
          Address: String(r.Address ?? ''),
          Country: String(r.Country ?? ''),
          Description: String(r.Description ?? ''),
          Photo: String(r.Photo ?? ''),
        }));

        resolve(mapped);
      });
    });
  }
);

export async function fetchHouses(): Promise<HouseRow[]> {
  return await getHousesFn();
}