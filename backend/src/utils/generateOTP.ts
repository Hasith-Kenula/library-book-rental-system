import crypto from "node:crypto";
//Generate a random 6-digits OTP
export const generateOTP = (): string => {
  return crypto.randomInt(100000, 1000000).toString();
};

//Hash OTP using SHA-256
export const hashOTP = (otp: string): string => {
  return crypto.createHash("sha256").update(otp).digest("hex");
};
