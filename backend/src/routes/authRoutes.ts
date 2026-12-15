import { Router } from "express";
import {
  getUserProfile,
  loginUser,
  registerUser,
  resendVerificationOTP,
  verifyEmailOTP,
} from "../controllers/authController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

//User registration
router.post("/register", registerUser);

//Email verfication
router.post("/verify-email", verifyEmailOTP);

//Re send verification
router.post("/resend-otp", resendVerificationOTP);

//User login
router.post("/login", loginUser);

router.get("/profile", authMiddleware, getUserProfile);

export default router;
