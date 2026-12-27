const { Client } = require('pg');
const { pool } = require('./pool');
const { runSchema, seedDatabase } = require('./seed');
require('dotenv').config();

async function ensureDatabaseExists() {
  const targetDb = process.env.DATABASE_URL
    ? new URL(process.env.DATABASE_URL).pathname.replace(/^\//, '')
    : process.env.PGDATABASE || 'urbanease_erp';

  if (!targetDb) return;

  const adminConfig = process.env.DATABASE_URL
    ? (() => {
        const u = new URL(process.env.DATABASE_URL);
        u.pathname = '/postgres';
        return { connectionString: u.toString() };
      })()
    : {
        host: process.env.PGHOST || 'localhost',
        port: Number(process.env.PGPORT || 5432),
        user: process.env.PGUSER || 'postgres',
        password: process.env.PGPASSWORD || 'postgres',
        database: 'postgres',
      };

  const client = new Client(adminConfig);
  try {
    await client.connect();
    const { rowCount } = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [targetDb]);
    if (!rowCount) {
      const safeName = targetDb.replace(/[^a-zA-Z0-9_]/g, '');
      await client.query(`CREATE DATABASE "${safeName}"`);
      console.log(`Created PostgreSQL database "${safeName}".`);
    }
  } finally {
    await client.end().catch(() => {});
  }
}

async function main() {
  const args = process.argv.slice(2);
  const doSeed = args.includes('--seed');
  const reset = args.includes('--reset');

  try {
    await ensureDatabaseExists();
    console.log('Running database schema...');
    await runSchema();
    console.log('Schema applied successfully.');

    if (doSeed || reset) {
      console.log(`Seeding database (reset=${reset})...`);
      const res = await seedDatabase({ reset });
      console.log(res.message);
    }
  } catch (err) {
    console.error('Database initialization failed:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
