const { insertLocationToPostGIS } = require("../repository/PG/issuseLocation");
const { getCounty } = require("../repository/PG/countiesRepo");
const {
  createMessage,
  getMessage,
  getUserMessage,
} = require("../repository/MessageRepo");
const FeedService = require("./FeedService");
class MessageService extends FeedService {
  async createMessage(body) {
    try {
      // Insert into PostGIS (point if lat/lng only, polygon if affectedArea is provided)

      if (body.affectedArea) {
        const parsed = JSON.parse(body.affectedArea);
        // if it's a FeatureCollection or Feature, extract geometry
        if (parsed.type === "Feature") {
          body.affectedArea = JSON.stringify(parsed.geometry);
        } else if (parsed.type === "FeatureCollection") {
          // take first feature
          body.affectedArea = JSON.stringify(parsed.features[0].geometry);
        } else {
          body.affectedArea = body.affectedArea; // already geometry
        }
      }
      console.log("Affected area", body.affectedArea);
      const id = await insertLocationToPostGIS(
        body.lat,
        body.lng,
        body.affectedArea ?? null
      );

      // Determine county name (using centroid lat/lng)
      const location_name = await getCounty(
        parseFloat(body.lat),
        parseFloat(body.lng)
      );

      // Attach metadata
      body["location_id"] = id;
      body["location_name"] = location_name;

      // Save metadata in Mongo
      const msg_created_response = await createMessage(body);

      console.log(
        "message service-create message success",
        msg_created_response
      );
      return msg_created_response;
    } catch (e) {
      console.log("message service-create message error", e);
      throw e;
    }
  }

  async getMessage(msg_id) {
    try {
      const msg_response = await getMessage(msg_id);

      return msg_response;
    } catch (e) {
      console.log("message service-create message error", e);
      throw e;
    }
  }
  async getUserMessage(user_id) {
    try {
      let msg_response = await getUserMessage(user_id);
      msg_response = msg_response.map((msg) => {
        return {
          _id: msg._id,
          title: msg.title,
          shortDescription: msg.shortDescription,
        };
      });
      return msg_response;
    } catch (e) {
      console.log("message service-create message error", e);
      throw e;
    }
  }
}
module.exports = { MessageService };
