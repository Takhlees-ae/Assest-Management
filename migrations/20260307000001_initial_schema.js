/**
 * Initial Database Schema
 * Creates all core tables for asset management system
 */

exports.up = async function(knex) {
  const createMissingTable = async (name, define) => {
    if (!(await knex.schema.hasTable(name))) {
      await knex.schema.createTable(name, define);
    }
  };

  // Users table
  await createMissingTable('users', table => {
    table.increments('id').primary();
    table.string('username', 100).notNullable().unique();
    table.string('email', 255).notNullable().unique();
    table.string('password', 255).notNullable();
    table.string('role', 50).notNullable().defaultTo('user');
    table.string('department', 100);
    table.string('oauth_provider', 50);
    table.string('oauth_id', 255);
    table.timestamps(true, true);

    // Indexes
    table.index('username');
    table.index('email');
    table.index('role');
  });

  // Laptops table
  await createMissingTable('laptops', table => {
    table.increments('id').primary();
    table.string('asset_name', 255).notNullable();
    table.string('asset_tag', 100).notNullable().unique();
    table.string('location', 255).notNullable();
    table.string('employee_name', 255).notNullable();
    table.date('collection_date').notNullable();
    table.text('remarks');
    table.timestamps(true, true);

    table.index('asset_name');
    table.index('asset_tag');
    table.index('location');
    table.index('employee_name');
  });

  // Monitors table
  await createMissingTable('monitors', table => {
    table.increments('id').primary();
    table.string('asset_name', 255).notNullable();
    table.string('asset_tag', 100).notNullable().unique();
    table.string('location', 255).notNullable();
    table.string('employee_name', 255).notNullable();
    table.date('collection_date').notNullable();
    table.text('remarks');
    table.timestamps(true, true);

    table.index('asset_tag');
    table.index('location');
    table.index('employee_name');
  });

  // Accessories table
  await createMissingTable('accessories', table => {
    table.increments('id').primary();
    table.string('asset_name', 255).notNullable();
    table.string('asset_tag', 100);
    table.string('location', 255).notNullable();
    table.string('employee_name', 255).notNullable();
    table.date('collection_date').notNullable();
    table.text('remarks');
    table.timestamps(true, true);

    table.index('asset_name');
    table.index('location');
    table.index('employee_name');
  });

  // ID Cards table
  await createMissingTable('id_cards', table => {
    table.increments('id').primary();
    table.string('asset_name', 255).notNullable();
    table.string('employee_id', 100).notNullable();
    table.string('location', 255).notNullable();
    table.string('employee_name', 255).notNullable();
    table.date('collection_date').notNullable();
    table.text('remarks');
    table.timestamps(true, true);

    table.index('employee_id');
    table.index('employee_name');
    table.index('location');
  });;
};

exports.down = function() {
  throw new Error('This migration can adopt existing tables and cannot safely be rolled back');
};
