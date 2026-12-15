import Jwt, { SignOptions } from "jsonwebtoken";
export const generateToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return Jwt.sign(
    {
      id: userId,
    },
    secret,
    { expiresIn: expiresIn as SignOptions["expiresIn"] },
  );
};
