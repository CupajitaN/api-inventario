require('dotenv').config();

const {
  DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
} = process.env;

module.exports = {
  development: {
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'postgres',
    logging: false,
  },
  test: {
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME + '_test',
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'postgres',
    logging: false,
  },
  production: {
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'postgres',
    logging: false,
  },
};
