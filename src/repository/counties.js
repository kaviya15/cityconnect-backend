const User = require("../models/users");
class CountyRepo {
  constructor(user_id) {
    this.user_id = user_id;
  }

  async followCounty(user_id, counties) {
    const user = await User.findByIdAndUpdate(
      user_id,
      {
        $push: { followed_counties: { $each: counties } },
      },
      { new: true }
    );

    return user.followed_counties;
  }
  async getFollowingCounties(user_id) {
    const user = await User.findById(user_id);
    console.log("user", user, user_id);
    return user.followed_counties;
  }
  
  async followerUserIdsForCounty(county_id) {
    // Match on array of followed_counties with { county_id: Number }
    const users = await User.find({ "followed_counties.county_id": county_id }).select("_id").lean();
    return users.map((u) => String(u._id));
  }

  async unFollowCounty(user_id, countyIds) {
    const ids = Array.isArray(countyIds) ? countyIds : [countyIds];
    const user = await User.findByIdAndUpdate(
      user_id,
      {
        $pull: {
          followed_counties: {
            county_id: { $in: ids },
          },
        },
      },
      { new: true }
    ).lean();
    return user?.followed_counties ?? [];
  }
}

module.exports = CountyRepo;
