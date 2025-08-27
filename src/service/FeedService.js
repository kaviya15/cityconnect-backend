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
const {
  getTopIssuesLocation,
  getNearbyIssues,
} = require("../repository/PG/issuseLocation");
const messageRepository = require("../repository/MessageRepo.js");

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

  // async findNearbyIssues(lat, lng, radius = 10000) {
  //   if (!lat || !lng) {
  //     throw new Error("Latitude and Longitude are required");
  //   }

  //   try {
  //     console.log("feed");
  //     let issues = await getNearbyIssues(lat, lng, radius);
  //     issues = issues.map((issue) => issue.id);
  //     let messages = await messageRepository.getRecentMessagesForIssues(issues);
  //     let { fullDescription, ...rest } = messages;
  //     return messages;
  //     // return issues;
  //   } catch (error) {
  //     console.error("Service Error - Nearby Issues:", error);
  //     throw new Error("Could not retrieve nearby issues");
  //   }
  // }

  async findNearbyIssues(lat, lng, radius = 10000) {
    if (!lat || !lng) throw new Error("Latitude and Longitude are required");

    try {
      // Step 1: PostGIS query
      const pgIssues = await getNearbyIssues(lat, lng, radius);
      const ids = pgIssues.map((p) => p.id);

      // Step 2: Fetch Mongo issues
      const mongoIssues = await messageRepository.getRecentMessagesForIssues(
        ids
      );

      // Step 3: Merge geometry into each Mongo issue
      const combined = mongoIssues.map((m) => {
        const pg = pgIssues.find((p) => p.id === m.location_id);
        return {
          ...(m.toObject?.() || m),
          geometry: pg ? pg.geometry : null,
        };
      });

      return combined;
    } catch (error) {
      console.error("Service Error - Nearby Issues:", error);
      throw new Error("Could not retrieve nearby issues");
    }
  }

  async getIssues(county_id, limit = 10) {
    if (!county_id) {
      throw new Error("county id is required");
    }

    try {
      console.log("feed");
      let issues = await getTopIssuesLocation([county_id], limit);
      issues = issues.map((issue) => issue.id);
      let messages = await messageRepository.getRecentMessagesForIssues(issues);
      let { fullDescription, ...rest } = messages;
      return messages;
      // return issues;
    } catch (error) {
      console.error("Service Error - Nearby Issues:", error);
      throw new Error("Could not retrieve nearby issues");
    }
  }
}

module.exports = FeedService;
