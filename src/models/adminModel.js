const pool = require("../config/postgres/db");
console.log("admin exec");

const bcrypt = require("bcrypt");
const saltRounds = 10;

class Admin {
  async insertAdmins() {
    for (const admin of admins) {
      try {
        const hashedPassword = await bcrypt.hash(admin.password, saltRounds);

        const query = `
        INSERT INTO admin_users (county_id, county_name, username, password)
        VALUES ($1, $2, $3, $4)
      `;

        await pool.query(query, [
          admin.county_id,
          admin.county_name,
          admin.username,
          hashedPassword,
        ]);
        console.log(`Inserted admin: ${admin.username}`);
      } catch (error) {
        console.error(`Error inserting ${admin.username}:`, error);
      }
    }
  }
}

console.log(`Inserted admin:`);
module.exports = { Admin };
