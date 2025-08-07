/**
 * Get issue IDs that are within the geometry of given county IDs.
 * Assumes issues table has 'geom' column of type GEOMETRY(POINT)
 * and counties table has 'geom' column of type GEOMETRY(POLYGON).
 *
 * @param {number[]} countyIds
 * @returns {Promise<number[]>} Array of issue IDs
 */
const pool = require("../../config/postgres/db");

module.exports.insertLocationToPostGIS = async function (lat, lng) {
  const query = `
          INSERT INTO locations (geom)
          VALUES (ST_SetSRID(ST_MakePoint($1, $2), 4326))
          RETURNING id
        `;
  const values = [lng, lat];
  const result = await pool.query(query, values);
  return result.rows[0].id;
};

module.exports.getTopIssuesLocation = async function (countyIds, limit = 2) {
  console.log(countyIds);
  const query = `
    SELECT i.id, i.created_at
    FROM locations i
    JOIN county_ireland c ON ST_Contains(c.wkb_geometry, i.geom)
    WHERE c.fid = ANY($1)
    ORDER BY i.created_at DESC
    LIMIT $2
  `;
  const { rows } = await pool.query(query, [countyIds, limit]);
  return rows;
  // console.log(rows.map((row) => ({ id: row.id, created_at: row.created_at })));
};

/**
 * Finds all issues within nkm of a given latitude and longitude.
 * @param {number} lat - Latitude of the user's location
 * @param {number} lng - Longitude of the user's location
 * @returns {Promise<Array>} - List of nearby issue rows
 */
module.exports.getNearbyIssues = async (lat, lng, n) => {
  // const query = `
  //   SELECT id,ST_X(geom) AS longitude,ST_Y(geom) AS latitude
  //   FROM locations
  //   WHERE ST_DWithin(
  //     geom::geography,
  //     ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography,
  //     $3
  //   );
  // `;
  const query = `
    SELECT id
    FROM locations
    WHERE ST_DWithin(
      geom::geography,
      ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography,
      $3
    );
  `;
  const values = [lng, lat, n]; // Note: lng first

  const result = await pool.query(query, values);
  console.log("db result", result.rows);
  return result.rows;
};
