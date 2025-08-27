// socket.js
const { Server } = require("socket.io");
const conversationService = require("./service/conversationService");
const User = require("./models/users");
const Admin = require("./models/adminModel");

function initSocket(server) {
  const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] },
  });

  io.on("connection", (socket) => {
    console.log("🔌 Client connected:", socket.id);

    socket.on("conversation:join", (conversationId) => {
      socket.join(`conversation:${conversationId}`);
      console.log(`📥 ${socket.id} joined conversation:${conversationId}`);
    });

    socket.on("conversation:leave", (conversationId) => {
      socket.leave(`conversation:${conversationId}`);
      console.log(`👋 ${socket.id} left conversation:${conversationId}`);
    });

    socket.on("message:send", async (data) => {
      const { conversationId, senderId, senderType, message } = data;
      console.log("convid", data);
      try {
        // ✅ Save message to DB
        const updatedConv = await conversationService.sendMessage(
          conversationId,
          senderId,
          senderType,
          message
        );

        let newMsg = updatedConv.messages[updatedConv.messages.length - 1];
        newMsg = newMsg.toObject ? newMsg.toObject() : newMsg;
        console.log("new msg", newMsg);
        // ✅ Broadcast to everyone in room
        if (newMsg.senderType === "user") {
          // console.log("User.findById(msg.senderId)", User.findById(msg.senderId));
          const user = await User.findById(newMsg.senderId).select("name");
          newMsg.senderName = user?.name || "User";
        } else if (newMsg.senderType === "admin") {
          const admin = await Admin.findById(newMsg.senderId).select("name");
          newMsg.senderName = admin?.name || "Admin";
        }

        io.to(`conversation:${conversationId}`).emit("message:new", {
          conversationId,
          ...newMsg,
        });
      } catch (err) {
        console.error("❌ Error saving message:", err.message);
        socket.emit("message:error", { error: "Could not save message" });
      }
    });

    socket.on("disconnect", () => {
      console.log("❌ Client disconnected:", socket.id);
    });
  });

  return io;
}

module.exports = initSocket;
