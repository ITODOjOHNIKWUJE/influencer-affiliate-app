// Simple knex config example (if you choose to use knex)
module.exports = {
  development: {
    client: 'pg',
    connection: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/influencer_aff',
    migrations: {
      directory: './migrations'
    }
  }
};
