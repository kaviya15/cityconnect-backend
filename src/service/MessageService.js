const { insertLocationToPostGIS } = require("../repository/PG/issuseLocation");
const { getCounty } = require("../repository/PG/countiesRepo");
const { createMessage } = require("../repository/MessageRepo");
const FeedService = require("./FeedService");
class MessageService extends FeedService {
  async createMessage(body) {
    try {
      const id = await insertLocationToPostGIS(body.lat, body.lng);
      const location_name = await getCounty(
        parseFloat(body.lat),
        parseFloat(body.lng)
      );
      body["location_id"] = id;
      body["location_name"] = location_name;
      const msg_created_response = await createMessage(body);
      console.log(
        "message service-create message success",
        msg_created_response
      );
      throw msg_created_response;
    } catch (e) {
      console.log("message service-create message error", e);
      throw e;
    }
  }
}
module.exports = { MessageService };
