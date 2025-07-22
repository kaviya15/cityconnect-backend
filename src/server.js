const express = require("express");
const app = express();
// const cookieParser = require("cookie-parser");
const ApiRoutes = require("./routes");
const { connectDB } = require("./config/mongodb/db");
const s3 = require("./config/aws/s3_bucket"); // Import AWS S3 configuration
const cors = require("cors");
require("dotenv").config();
// require("./repository/feedsRepo");
const PORT = process.env.PORT || 5000;

app.use(express.json());
// app.use(cookieParser());
app.use(cors());
app.use("/api", ApiRoutes);
app.listen(PORT, async () => {
  await connectDB();

  console.log("listening port");
});
