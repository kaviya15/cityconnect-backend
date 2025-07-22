const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "postgres",
  password: process.env.DB_PASSWORD || "Kaviya@123",
  port: process.env.DB_PORT || 5432,
});

console.log("from model db");

/**
 * create admin users
 */
module.exports = pool;
