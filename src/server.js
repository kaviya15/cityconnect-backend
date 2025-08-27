const express = require("express");
const http = require("http");
const cors = require("cors");
require("dotenv").config();

const ApiRoutes = require("./routes");
const { connectDB } = require("./config/mongodb/db");
const initSocket = require("./socket"); // ✅ import socket setup

const PORT = process.env.PORT || 5000;

const app = express();
const server = http.createServer(app);

// ✅ Middleware
app.use(express.json());
app.use(cors({ origin: "*", credentials: true })); // dev only

// ✅ Routes
app.use("/api", ApiRoutes);

// ✅ Init Socket
const io = initSocket(server);

// ✅ Start server
server.listen(PORT, async () => {
  await connectDB();
  console.log(`🚀 Server + Socket listening on port ${PORT}`);
});
