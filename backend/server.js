import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authroutes.js"
import matchRoutes from "./routes/matchRoutes.js";

dotenv.config();

import { testConnection } from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/matches", matchRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("Study Group Auto-Matcher API is running...");
});

// Start server
const startServer = async () => {
  const isConnected = await testConnection();
  if (isConnected) {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } else {
    console.error("Stopping server: Database connection failed.");
    process.exit(1);
  }
};

startServer();
