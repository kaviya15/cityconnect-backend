const app = require("express").Router();
const CountyRoutes = require("./v1/Counties");
const AuthRoutes = require("./v1/AuthRouter");
const MessageRoutes = require("./v1/MessageRouter");
const commentRoutes = require("./v1/CommentRoute");
const statusRoutes = require("./v1/Issue/StatusRouter");
const adminRoutes = require("./v1/admin");
const convoRoute = require("./v1/conversations");
const savedRoutes = require("./v1/savedRoutes");

// const notificationRoutes = require("./v1/notificationRoutes");
// const preferenceRoutes = require("./v1/notificationPreferenceRoutes");

app.use("/county", CountyRoutes);
app.use("/users", AuthRoutes);
app.use("/message", MessageRoutes);
app.use("/comments", commentRoutes);
app.use("/status", statusRoutes);
app.use("/admin", adminRoutes);
app.use("/conversation", convoRoute);
app.use("/saved", savedRoutes);
// app.use("/notifications", notificationRoutes);
// app.use("/notification-preferences", preferenceRoutes);
// router.use("/message");
module.exports = app;
