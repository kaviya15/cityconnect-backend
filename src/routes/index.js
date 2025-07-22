const app = require("express").Router();
const CountyRoutes = require("./v1/Counties");
const AuthRoutes = require("./v1/AuthRouter");
const MessageRoutes = require("./v1/MessageRouter");
app.use("/county", CountyRoutes);
app.use("/users", AuthRoutes);
app.use("/message", MessageRoutes);
// router.use("/message");
module.exports = app;
