import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { getMyOrders } from "../controllers/orderController";

const router = Router();

// All order routes require authentication
router.use(authMiddleware);

// Get logged-in user's orders
router.get("/my-orders", getMyOrders);

export default router;
