/**
 * Get issue IDs that are within the geometry of given county IDs.
 * Assumes issues table has 'geom' column of type GEOMETRY(POINT)
 * and counties table has 'geom' column of type GEOMETRY(POLYGON).
 *
 * @param {number[]} countyIds
 * @returns {Promise<number[]>} Array of issue IDs
 */
const pool = require("../../config/postgres/db");



/**
 * Insert a point or polygon into PostGIS.
 * @param {number} lat - latitude (for point)
 * @param {number} lng - longitude (for point)
 * @param {string|null} affectedArea - GeoJSON string (for polygon)
 * @returns {number} - location id
 */
module.exports.insertLocationToPostGIS = async function (
  lat,
  lng,
  affectedArea = null
) {
  let query, values;

  if (affectedArea) {
    // Polygon
    query = `
      INSERT INTO locations (geom)
      VALUES (ST_SetSRID(ST_GeomFromGeoJSON($1), 4326))
      RETURNING id
    `;
    values = [affectedArea];
  } else {
    // Point
    query = `
      INSERT INTO locations (geom)
      VALUES (ST_SetSRID(ST_MakePoint($1, $2), 4326))
      RETURNING id
    `;
    values = [lng, lat]; // important: lng first
  }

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
// module.exports.getNearbyIssues = async (lat, lng, n) => {
//   // const query = `
//   //   SELECT id,ST_X(geom) AS longitude,ST_Y(geom) AS latitude
//   //   FROM locations
//   //   WHERE ST_DWithin(
//   //     geom::geography,
//   //     ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography,
//   //     $3
//   //   );
//   // `;
//   const query = `
//     SELECT id
//     FROM locations
//     WHERE ST_DWithin(
//       geom::geography,
//       ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography,
//       $3
//     );
//   `;
//   const values = [lng, lat, n]; // Note: lng first

//   const result = await pool.query(query, values);
//   console.log("db result", result.rows);
//   return result.rows;
// };


module.exports.getNearbyIssues = async (lat, lng, n) => {
  const query = `
    SELECT 
      id,
      ST_AsGeoJSON(geom) AS geometry
    FROM locations
    WHERE ST_DWithin(
      geom::geography,
      ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography,
      $3
    );
  `;
  const values = [lng, lat, n]; // lng first

  const result = await pool.query(query, values);
  return result.rows.map((row) => ({
    id: row.id,
    geometry: JSON.parse(row.geometry),
  }));
};
