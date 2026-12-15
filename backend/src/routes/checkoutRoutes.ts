import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { checkout } from "../controllers/checkoutController";

const router = Router();

//Project all checkout routes
router.use(authMiddleware);

//Checkout
router.post("/", checkout);

export default router;
