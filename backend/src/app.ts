import express from "express";
import "dotenv/config";
import cors from "cors";
import notFoundMiddlware from "./middleware/notFoundMiddleware";
import errorMiddleware from "./middleware/errorMiddleware";
import authRoutes from "./routes/authRoutes";
import bookRoute from "./routes/bookRoutes";
import cartRoute from "./routes/cartRoute";
import checkoutRoute from "./routes/checkoutRoutes";
import orderRoute from "./routes/orderRoutes";

import { sendSuccess } from "./utils/apiResponse";

const app = express();

//Global Middlware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Health Check
app.get("/api/health", (_req, res) => {
  sendSuccess(res, 200, "Library Rental API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoute);
app.use("/api/cart", cartRoute);
app.use("/api/checkout", checkoutRoute);
app.use("/api/orders", orderRoute);

//404 Handler
app.use(notFoundMiddlware);

//Global Error Handler
app.use(errorMiddleware);

export default app;
