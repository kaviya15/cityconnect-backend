const { response } = require("express");
const { MessageService } = require("../service/MessageService");
const { sendSuccessResponse, sendErrorResponse } = require("./Controller");
class MessageController {
  constructor() {
    this.messageService = new MessageService();
    console.log(this.messageService);
  }
  createMessage = async (req, res) => {
    try {
      const response = await this.messageService.createMessage(req.body);
      console.log("message controller", response);
      /** create a notification as well  */

      sendSuccessResponse(res, response);
    } catch (e) {
      console.log("message controller error", e);
      sendErrorResponse(res, e);
    }
  };

  deleteMessage = async (req, res) => {
    try {
      const response = await this.messageService.deleteMessage(
        req.params.msg_id
      );
      console.log(" delete message controller", response, req.params.msg_id);
      return sendSuccessResponse(res, response);
    } catch (e) {
      console.log("message controller error", e);
      sendErrorResponse(res, e);
    }
  };

  getFeed = async (req, res) => {
    try {
      const feedResponse = await this.messageService.generateFeed(
        req.body.user_id
      );
      return sendSuccessResponse(res, feedResponse);
    } catch (e) {
      sendErrorResponse(res, e);
    }
  };

  getMessage = async (req, res) => {
    try {
      const feedResponse = await this.messageService.getMessage(
        req.params.msg_id
      );
      return sendSuccessResponse(res, feedResponse);
    } catch (e) {
      sendErrorResponse(res, e);
    }
  };



  getNearbyIssues = async (req, res) => {
    const { lat, lng } = req.body;
    console.log("controller", this.messageService);

    try {
      const issues = await this.messageService.findNearbyIssues(lat, lng);
      res.json({ success: true, issues });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  getIssues = async (req, res) => {
    const county_id = req.params.id;
    try {
      const issues = await this.messageService.getIssues(county_id);
      res.json({ success: true, issues });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
  getUserIssues = async (req, res) => {
    const user_id = req.params.id;
    try {
      const issues = await this.messageService.getUserMessage(user_id);
      res.json({ success: true, issues });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
}

module.exports = { MessageController };
