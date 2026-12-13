import { RowDataPacket } from "mysql2";
import { pool } from "../db";

export interface LoginUser extends RowDataPacket {
  id: number
  user_name: string
  email: string
  password: string
}


export async function findUserForLogin(email: string): Promise<LoginUser | undefined> {
  const [rows] = await pool.query<LoginUser[]>(
    "SELECT id, user_name , email, password FROM signup WHERE email = ?",
    [email],
  );
  return rows[0];
}