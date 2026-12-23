/**
 * Idempotent migration to ensure case_details and keys tables
 * exist regardless of whether migrations 3 and 4 ran.
 *
 * Safe to run multiple times — all operations check existence first.
 */

const { up: ensureKeys } = require('./20260307000004_fix_keys_table_schema');

exports.up = async function (knex) {
  // ── 1. Ensure case_details table exists ──────────────────────────────
  const hasCaseDetails = await knex.schema.hasTable('case_details');
  if (!hasCaseDetails) {
    await knex.schema.createTable('case_details', (table) => {
      table.increments('id').primary();
      table.string('name', 255).notNullable();
      table.string('customer_name', 255).notNullable();
      table.string('customer_phone', 20).notNullable();
      table.date('case_date').notNullable();
      table.string('case_number', 100).notNullable();
      table.string('case_type', 100).notNullable();
      table.text('remarks');
      table.timestamps(true, true);

      table.index('name');
      table.index('customer_name');
      table.index('case_number');
      table.index('case_date');
    });
  }

  await ensureKeys(knex);
};

exports.down = async function () {
  // Intentionally left empty — this migration resolves schema drift
  // and cannot be meaningfully reversed without knowing the prior state.
  return Promise.resolve();
};
