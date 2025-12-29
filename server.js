import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from '../Backend/router/user.router.js'

dotenv.config();
const app = express();

app.use(express.json()); // IMPORTANT
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/api/users", userRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
