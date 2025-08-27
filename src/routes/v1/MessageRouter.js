const router = require("express").Router();
const { MessageController } = require("../../controller/MessageController");
const messageController = new MessageController();
const { upload, uploadToS3 } = require("../../middlewares/uploads");
router.post(
  "/",
  upload.array("media", 8), // up to 8 files
  uploadToS3,
  messageController.createMessage
);

router.delete("/:msg_id", messageController.deleteMessage);
router.post("/get_feeds", messageController.getFeed);
router.get("/msg/:msg_id", messageController.getMessage);
router.post("/nearby_issues", messageController.getNearbyIssues);
router.get("/issues/county/:id", messageController.getIssues);
router.get("/get_my_issues/:id", messageController.getUserIssues);
module.exports = router;
