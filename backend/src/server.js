import express from "express";
import cors from "cors";
import dns from "dns";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.routes.js"; // ✅ import router

dns.setServers(["8.8.8.8", "1.1.1.1"]);

connectDB();

const app = express();

// Middleware
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use("/api/users", userRoutes); // ✅ FIXED

// Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend!" });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});