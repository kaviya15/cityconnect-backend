const { CountiesController } = require("../../controller/CountiesController");

const router = require("express").Router();
const countiesController = new CountiesController();
console.log(
  countiesController,
  "controller",
  typeof countiesController.getCountiesName
);
router.get("/get_counties/:id", countiesController.getCountiesName);
router.post("/follow_counties", countiesController.addCountiesName);
router.post("/get_following_counties", countiesController.getFolloweCounties);
router.post("/unfollow_counties", countiesController.unFollowCounties);

module.exports = router;
