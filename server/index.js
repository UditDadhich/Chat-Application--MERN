import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDataBase from "./db/connectDB.js";
import authRouter from "./routes/authRoutes.js";
import Messagerouter from "./routes/messageRoutes.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.routes.js";
import cors from "cors";
import { app, server } from "./socket/socket.js";

// const app = express();
// Now use app from Socker IO


app.use(
  cors({
    origin: process.env.ORIGIN_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
const port = process.env.PORT || 5000;


app.use("/api/auth", authRouter);


app.use("/api/message", Messagerouter);


app.use("/api/user", userRouter);


console.log("JWT_SECRET:", process.env.JWT_SECRET);


connectDataBase();
server.listen(port, () => {
  console.log(`Server running on port : ${port}`);
});
