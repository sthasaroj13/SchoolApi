import { Request, Response } from "express";
import { findUserForLogin } from "../service/login.service";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import "dotenv/config";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
};
export async function login(req: Request, res: Response) {
  try {

    const { email, password } = req.body ?? {}



    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await findUserForLogin(String(email))

    const vaild = user && (await bcrypt.compare(String(password), user.password))
    if (!vaild) {
      return res.status(401).json({ message: "Invalid email or password" });

    }

    const secret = process.env.JWT_SECRET
    if (!secret) throw new Error("JWT_SECRET is not set");

    const token = jwt.sign({ id: user.id, email: user.email, user_name: user.user_name }, secret, {
      expiresIn: "8h"
    })
    res.cookie("token", token, {
      ...cookieOptions,
      maxAge: 8 * 60 * 60 * 1000,
    });
    return res.json({
      message: "Login successful",
      token,
      user: { id: user.id, user_name: user.user_name, email: user.email },
    })
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({ message: "Internal server error" });

  }


}
export function logout(req: Request, res: Response) {
  res.clearCookie("token", cookieOptions);
  return res.json({ message: "Logged out" });
}