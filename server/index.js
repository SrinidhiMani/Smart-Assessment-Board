require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./utils/db");
const app = require("./app");

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.set("io", io);

io.on("connection", (socket) => {
  const role = socket.handshake.query.role;
  if (role === "admin") {
    socket.join("admins");
  }

  socket.on("student-alert", (payload) => {
    io.to("admins").emit("proctor-alert", payload);
  });
});

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB(process.env.MONGO_URI);
  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
})();
