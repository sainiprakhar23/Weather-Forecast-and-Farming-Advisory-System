import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import advisoryRoutes from "./routes/advisoryRoutes.js";



dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/weather", weatherRoutes);
app.use("/api/advisories", advisoryRoutes);



// 🔴 THIS LINE MUST EXIST
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend + MongoDB connected");
});

const PORT = process.env.PORT || 5000;

console.log("Advisory routes loaded");
console.log("🔥 THIS SERVER FILE IS RUNNING 🔥");


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
