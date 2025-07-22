const { getAllCounties } = require("../repository/counties");
const CountyRepo = require("../repository/counties");
const { Admin } = require("../models/adminModel");
class CountiesService {
  constructor() {
    // this.countiesModel = new County();
    this.countyRepo = new CountyRepo();
    console.log("instantitating inside serivice");
  }

  async getCountiesNamesService() {
    console.log("Counties get name service");
    // format data
    try {
      const response = await getAllCounties();
      let result = [];
      for (let resp of response) {
        result.push({
          id: resp.fid,
          counties_name: resp.name_en
            ? resp.name_en.split(" ")[1]
            : resp.alt_name.split(" ")[1],
          selected: false,
        });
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

  async getFolloweCountiesService(user_id, counties) {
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
