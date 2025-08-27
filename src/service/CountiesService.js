const { getAllCounties } = require("../repository/PG/countiesRepo");
const CountyRepo = require("../repository/counties");
const { Admin } = require("../models/adminModel");
class CountiesService {
  constructor() {
    // this.countiesModel = new County();
    this.countyRepo = new CountyRepo();
    console.log("instantitating inside serivice");
  }

  async getCountiesNamesService(user_id) {
    console.log("Counties get name service");
    // format data
    try {
      const response = await getAllCounties();
      const following_county = await this.getFolloweCountiesService(user_id);

      const followed_county_names = following_county.map((c) => c.county_name);
      console.log("Following county", followed_county_names);
      let result = [];
      for (let resp of response) {
        console.log("Following county", resp.name_en);
        const c_name = resp.name_en
          ? resp.name_en.split(" ")[1]
          : resp.alt_name.split(" ")[1];
        if (!followed_county_names.includes(c_name)) {
          result.push({
            id: resp.fid,
            county_name: c_name,
            selected: false,
          });
        }
      }
      return result;
    } catch (e) {
      return e;
    }
  }

  async addCountiesNamesService(user_id, values) {
    console.log("Counties add name service");
    // format data
    try {
      const response = await this.countyRepo.followCounty(user_id, values);
      return response;
    } catch (e) {
      return e;
    }
  }

  async getFolloweCountiesService(user_id) {
    console.log("Counties add name service");
    // format data
    try {
      const response = await this.countyRepo.getFollowingCounties(user_id);
      return response;
    } catch (e) {
      return e;
    }
  }

  async unFollowCounties(user_id, counties) {
    console.log("Counties add name service");
    // format data
    try {
      const response = await this.countyRepo.unFollowCounty(user_id, counties);
      return response;
    } catch (e) {
      return e;
    }
  }
}

module.exports = { CountiesService };
