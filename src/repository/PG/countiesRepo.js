const pool = require("../../config/postgres/db");
// const { Pool } = require("pg");

module.exports.getAllCounties = async function () {
  try {
    const result = await pool.query(
      "SELECT fid, name_en,alt_name FROM county_ireland"
    );
    console.log("DB result", result.rows);
    return result.rows;
  } catch (error) {
    console.error("Error fetching counties:", error);
    throw error;
  }
};

module.exports.getCounty = async function (lat, long) {
  try {
    const result = await pool.query(
      "SELECT name_tag FROM county_ireland AS IRL WHERE ST_Contains(IRL.wkb_geometry, ST_SetSRID(ST_MakePoint($1, $2), 4326))",
      [long, lat] // Ensure correct order: longitude first, latitude second
    );
    console.log("DB result", result.rows, lat, long);
    return result.rows[0].name_tag;
  } catch (error) {
    console.error("Error fetching counties:", error);
    throw error;
  }
};

module.exports.getFolloweCounties = async function (usr_id) {
  try {
    const result = await pool.query(
      "SELECT * FROM preferred_counties where user_id = $1",
      [usr_id]
    );
    console.log("DB result", result.rows, usr_id);
    return result.rows;
  } catch (error) {
    console.error("Error fetching counties:", error);
    throw error;
  }
};
module.exports.addAllCounties = async function (usr_id, values) {
  try {
    console.log("model layer", values);
    for (let val of values) {
      const result = await pool.query(
        "INSERT INTO preferred_counties (user_id, county_id) VALUES ($1, $2)",
        [usr_id, val]
      );
    }

    return this.getFolloweCounties(usr_id);
  } catch (error) {
    console.error("Error fetching counties:", error);
    throw error;
  }
};

// new County().getAllCounties();

console.log(" ciynty exec");
