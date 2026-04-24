const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const errorHandler = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const examRoutes = require("./routes/examRoutes");
const aiRoutes = require("./routes/aiRoutes");
const adminRoutes = require("./routes/adminRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

// Default no-op emitter so routes depending on io won't crash on serverless.
app.set("io", {
  to() {
    return {
      emit() {
        return null;
      },
    };
  },
});

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
  })
);

app.get("/api/health", (req, res) => {
  res.json({ message: "SAB API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/exam", examRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/feedback", feedbackRoutes);

app.use(errorHandler);

module.exports = app;
