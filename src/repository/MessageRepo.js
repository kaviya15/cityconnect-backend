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
    console.log("Message repository", body);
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
module.exports.getUserMessage = async function (user_id) {
  // List of issue Ids
  // return the feeds/messaages
  try {
    const my_issues = await Issue.find({ userId: user_id });
    return my_issues;
  } catch (err) {
    throw err;
  }
};
