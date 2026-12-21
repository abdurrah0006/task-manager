const mongoose = require("mongoose");
require("dotenv").config();

const http = require("http");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const { initSockets } = require("./sockets/socket");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Copy .env.example to .env and set it.");
  process.exit(1);
}

const clientOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

const app = express();
app.use(cors({ origin: clientOrigins }));
app.use(express.json({ limit: "100kb" }));

const server = http.createServer(app);
app.set("io", initSockets(server, clientOrigins));

app.get("/api/health", (_req, res) => {
  const storage = process.env.STORAGE_MODE || "persistent";
  const ready = mongoose.connection.readyState === 1;
  res.set("Cache-Control", "no-store");
  if (!ready) return res.status(503).json({ status: "unavailable", storage });
  res.json({ status: "ok", storage });
});
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
