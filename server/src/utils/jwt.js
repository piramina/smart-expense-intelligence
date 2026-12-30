import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
  return jwt.sign(
    {},
    process.env.JWT_SECRET,
    {
      subject: userId.toString(),
      algorithm: "HS256",
      expiresIn: "1h",
      issuer: "smart-expense-api",
      audience: "smart-expense-app",
    }
  );
};

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};