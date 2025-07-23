const Issue = require("../models/IssueModel");

module.exports.getRecentMessagesForIssues = async function (listOfIds) {
  // List of issue Ids
  // return the feeds/messaages
  try {
    const feeds = await Issue.find({ location_id: { $in: listOfIds } });
    return feeds;
  } catch (err) {
    throw err;
  }
};

module.exports.createMessage = async function (body) {
  // store message to mongo db
  try {
    const msg_created_response = await new Issue(body);
    await msg_created_response.save();
    return msg_created_response;
  } catch (err) {
    throw err;
  }
};
module.exports.getMessage = async function (msg_id) {
  // List of issue Ids
  // return the feeds/messaages
  try {
    const feeds = await Issue.find({ _id: msg_id });
    return feeds;
  } catch (err) {
    throw err;
  }
};
