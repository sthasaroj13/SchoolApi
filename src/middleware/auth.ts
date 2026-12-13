import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
export function requireAuth(req: Request, res: Response, next: NextFunction) {


    const token = req.cookies?.token
    const secret = process.env.JWT_SECRET

    if (!token || !secret) {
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