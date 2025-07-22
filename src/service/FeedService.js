// feedService.js
// -----------------------------------------------------------------------------
// Feed generation service layer.
// -----------------------------------------------------------------------------
// Retrieves top messages for issues located inside counties followed by a user.
//
// Service Layer
//  └── feedService.js
// Repository Layer
//  ├── userRepository.js (MongoDB – user data)
//  ├── messageRepository.js (MongoDB – messages)
//  └── issueRepository.js (PostGIS – spatial queries)
/**
 * Generate a personalised feed for a user.
 *
 * @param {string|mongoose.Types.ObjectId} userId – The user’s MongoDB _id.
 * @param {number} [limit=10]                     – Maximum number of messages.
 * @returns {Promise<Array>}                      – Array of message documents.
 */

const CountyRepo = require("../repository/counties");
const { getTopIssuesLocation } = require("../repository/PG/issuseLocation");
const messageRepository = require("../repository/MessageRepo");

class FeedService {
  async generateFeed(userId, limit = 10) {
    let countyIds = await new CountyRepo().getFollowingCounties(userId);
    console.log("county ids followed;:", countyIds);
    if (!countyIds.length) return [];
    countyIds = countyIds.map((values) => values.county_id);
    let issueIds = await getTopIssuesLocation(countyIds, limit);
    console.log("issue id", issueIds);
    if (!issueIds.length) return [];
    issueIds = issueIds.map((row) => row.id);
    const messages = await messageRepository.getRecentMessagesForIssues(
      issueIds
    );
    return messages;
  }
}

module.exports = FeedService;
