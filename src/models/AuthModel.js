const pool = require("../config/postgres/db");
// const { Pool } = require("pg");

class Auth {
  async findOne(email) {
    try {
      const result = await pool.query("SELECT * FROM Users where email = $1", [
        email,
      ]);
      console.log("DB result", result.rows);
      return result.rows;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  }
  async save(email, password) {
    try {
      const query = `
        INSERT INTO Users (email, password)
        VALUES ($1, $2)
      `;

      await pool.query(query, [email, password]);
      return this.findOne(email);
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  }
}

// new County().getAllCounties();

module.exports = { Auth };
console.log("");
