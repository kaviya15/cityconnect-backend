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
    return user.followed_counties;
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
