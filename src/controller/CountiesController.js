const { CountiesService } = require("../service/CountiesService");
const { sendSuccessResponse, sendErrorResponse } = require("./Controller");
class CountiesController {
  constructor() {
    console.log("countysercice inside controlelr");
    this.CountiesService = new CountiesService();
    this.getCountiesName = this.getCountiesName.bind(this);
  }

  getCountiesName = async (req, res) => {
    try {
      // make service call
      console.log("Counties get name controller");
      const get_counties = await this.CountiesService.getCountiesNamesService(
        req.params.id
      );
      if (Array.isArray(get_counties) && get_counties.length > 0) {
        sendSuccessResponse(res, get_counties);
      } else {
        sendErrorResponse(res, get_counties);
      }
    } catch (e) {
      sendErrorResponse(res, e);
    }
  };

  addCountiesName = async (req, res) => {
    console.log("controller layer", res);
    try {
      const add_counties = await this.CountiesService.addCountiesNamesService(
        req.body.user_id,
        req.body.values
      );
      console.log("follow counties", add_counties);
      sendSuccessResponse(res, add_counties);
    } catch (e) {
      sendErrorResponse(res, e);
    }
  };
  getFolloweCounties = async (req, res) => {
    try {
      const get_counties = await this.CountiesService.getFolloweCountiesService(
        req.body.id
      );
      console.log("following counties", get_counties);
      sendSuccessResponse(res, get_counties);
    } catch (e) {
      sendErrorResponse(res, e);
    }
  };

  unFollowCounties = async (req, res) => {
    try {
      const get_counties = await this.CountiesService.unFollowCounties(
        req.body.id,
        req.body.county_ids
      );
      console.log("following counties", get_counties);
      sendSuccessResponse(res, get_counties);
    } catch (e) {
      sendErrorResponse(res, e);
    }
  };
}

module.exports = { CountiesController };
