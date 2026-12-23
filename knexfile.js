// Knex configuration for database migrations
require('dotenv').config();

const { normalizeLegacyEnvironmentVariables } = require('./src/config/env');

normalizeLegacyEnvironmentVariables();

const ssl = process.env.DB_SSL_REJECT_UNAUTHORIZED === 'false'
  ? { rejectUnauthorized: false }
  : undefined;
const connection = process.env.DATABASE_URL ? {
  connectionString: process.env.DATABASE_URL,
  ssl
} : {
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT || 5432,
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE || 'asset_management',
  ssl
};

module.exports = {
  development: {
    client: 'pg',
    connection,
    migrations: {
      directory: './migrations',
      tableName: 'knex_migrations'
    },
    seeds: {
      directory: './seeds'
    }
  },

  production: {
    client: 'pg',
    connection,
    migrations: {
      directory: './migrations',
      tableName: 'knex_migrations'
    },
    pool: {
      min: 2,
      max: 10
    }
  }
};
