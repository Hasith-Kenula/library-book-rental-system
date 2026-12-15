import { NextFunction, Request, Response } from "express";
import { sendError, sendSuccess } from "../utils/apiResponse";
import User from "../models/userModel";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken";
import { generateOTP, hashOTP } from "../utils/generateOTP";
import {
  deletePendingRegistration,
  getPendingRegistration,
  savePendingRegistration,
} from "../services/pendingRegistrationService";
import { sendEmailVerificationOTP } from "../services/emailService";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      sendError(res, 400, "Please provide name, email and password");
      return;
    }

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // Check whether the email already exists
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      sendError(res, 409, "Email is already registered");
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate and hash OTP
    const otp = generateOTP();
    const hashedOTP = hashOTP(otp);

    // Set OTP expiration time (5 minutes)
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    // Save pending registration in memory
    savePendingRegistration(normalizedEmail, {
      name,
      email: normalizedEmail,
      password: hashedPassword,
      otpHash: hashedOTP,
      expiresAt: otpExpires,
      attempts: 0,
    });

    try {
      // Send verification OTP email
      await sendEmailVerificationOTP(normalizedEmail, otp);
    } catch (emailError) {
      // Remove pending registration if email sending fails
      deletePendingRegistration(normalizedEmail);
      throw emailError;
    }

    sendSuccess(res, 200, "OTP sent successfully. Please verify your email.", {
      email: normalizedEmail,
      expiresIn: 300,
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmailOTP = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, otp } = req.body;

    // Check required fields
    if (!email || !otp) {
      sendError(res, 400, "Please provide email and OTP");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Get pending registration
    const pendingRegistration = getPendingRegistration(normalizedEmail);

    if (!pendingRegistration) {
      sendError(res, 400, "OTP is invalid or expired. Please register again.");
      return;
    }

    // Check OTP attempts
    if (pendingRegistration.attempts >= 5) {
      deletePendingRegistration(normalizedEmail);
      sendError(
        res,
        429,
        "Too many incorrect attempts. Please register again.",
      );
      return;
    }

    // Compare OTP
    const hashedOTP = hashOTP(otp);

    if (hashedOTP !== pendingRegistration.otpHash) {
      pendingRegistration.attempts += 1;

      sendError(res, 400, "Invalid OTP");
      return;
    }

    // Check whether email is already registered
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      deletePendingRegistration(normalizedEmail);
      sendError(res, 409, "Email is already registered");
      return;
    }

    // Create verified user
    const user = await User.create({
      name: pendingRegistration.name,
      email: pendingRegistration.email,
      password: pendingRegistration.password,
    });

    // Remove pending registration
    deletePendingRegistration(normalizedEmail);

    sendSuccess(
      res,
      201,
      "Email verified and registration completed successfully",
      {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    );
  } catch (error) {
    next(error);
  }
};

export const resendVerificationOTP = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email } = req.body;

    // Check required fields
    if (!email) {
      sendError(res, 400, "Please provide email");
      return;
    }

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // Check whether the email is already registered
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      sendError(res, 409, "Email is already registered");
      return;
    }

    // Get pending registration
    const pendingRegistration = getPendingRegistration(normalizedEmail);

    if (!pendingRegistration) {
      sendError(
        res,
        400,
        "Registration session expired. Please register again.",
      );
      return;
    }

    // Generate new OTP
    const otp = generateOTP();
    const hashedOTP = hashOTP(otp);

    // Set new expiration time (5 minutes)
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    // Send new OTP email
    await sendEmailVerificationOTP(normalizedEmail, otp);

    // Update pending registration
    savePendingRegistration(normalizedEmail, {
      ...pendingRegistration,
      otpHash: hashedOTP,
      expiresAt: otpExpires,
      attempts: 0,
    });

    sendSuccess(
      res,
      200,
      "A new verification code has been sent to your email.",
      {
        email: normalizedEmail,
        expiresIn: 300,
      },
    );
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, password } = req.body;

    //Check required fields
    if (!email || !password) {
      sendError(res, 400, "Please provide email and password");
      return;
    }

    //Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      sendError(res, 401, "Invalid email or password");
      return;
    }

    //Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      sendError(res, 401, "Invalid email or password");
      return;
    }

    //Generate JWT Token
    const token = generateToken(user._id.toString());

    sendSuccess(res, 200, "Login successful", {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserProfile = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = await User.findById(req.user?.id).select("-password");

    if (!user) {
      sendError(res, 404, "User not found");
      return;
    }

    sendSuccess(res, 200, "User profile retrived successfully", {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};
