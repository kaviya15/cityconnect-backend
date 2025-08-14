const app = require("express").Router();
const CountyRoutes = require("./v1/Counties");
const AuthRoutes = require("./v1/AuthRouter");
const MessageRoutes = require("./v1/MessageRouter");
const commentRoutes = require("./v1/CommentRoute");

app.use("/county", CountyRoutes);
app.use("/users", AuthRoutes);
app.use("/message", MessageRoutes);
app.use("/comments", commentRoutes);

// router.use("/message");
module.exports = app;
