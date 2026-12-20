import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const header = req.headers.authorization;
    const bearer = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
    const token = req.cookies?.token ?? bearer;
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        console.error("JWT_SECRET is not set");
        res.status(500).json({ message: "Server configuration error" });
        return;
    }
    if (!token) {
        res.status(401).json({ message: "Not logged in" });
        return;
    }
    try {
        res.locals.user = jwt.verify(token, secret);
        next();
    } catch {
        res.status(401).json({ message: "Invalid or expired token" });
    }
}