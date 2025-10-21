// db/migrations.ts
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export const db = drizzle(pool);

async function runMigrations() {
  try {
    await migrate(db, { migrationsFolder: './db/migrations' });
    console.log('Migrations completed');
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
}
