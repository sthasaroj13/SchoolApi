import { Request, Response } from "express";
import { createUser, findUserByEmail } from "../service/signup.service";

export async function signup(req: Request, res: Response) {


    try {
        const { user_name, email, password } = req.body;
        if (!user_name || !email || !password) {
            return res.status(400).json({ message: 'User name, email, and password are required fields' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }
        if (String(password).length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long' });
        }
        const existing = await findUserByEmail(email);
        if (existing) {
            return res.status(409).json({ error: 'Email already registered' });
        }
        const user = await createUser({ user_name, email, password });
        return res.status(201).json({ message: 'Signup successful', user });


    } catch (error) {
        console.error('Error during signup:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}