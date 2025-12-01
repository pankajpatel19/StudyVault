import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import noteRoutes from "./routes/noteRoute.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import AdminRoutes from "./routes/adminRoute.js";
import QuizRoutes from "./routes/quizRoutes.js";

import http from "http";
import { Server } from "socket.io";

const app = express();
const port = process.env.PORT || 8080;

dotenv.config({ path: ".env" });
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------------------------------------------socket
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST"],
  },
});

app.set("io", io);
io.on("connection", (socket) => {
  console.log("🟢 Admin connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("🔴 Admin disconnected:", socket.id);
  });
});
//Paths
//rebase
//Routes
// -----------------------------------------------
app.use("/api/user", userRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin", AdminRoutes);
app.use("/api/quiz", QuizRoutes);
// ---------------------------------------------

server.listen(port, () => {
  console.log(`server start on ${port}`);
});
