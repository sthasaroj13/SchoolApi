import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../db";
import bcrypt from 'bcrypt';
export interface SignupInput {
    user_name: string;
    email: string;
    password: string;
}
export interface userRow extends RowDataPacket {
    user_name: string;
    email: string;
    password: string;
}

export async function findUserByEmail(email: string): Promise<userRow | null> {
    const [rows] = await pool.execute<userRow[]>(

        'select id , user_name, email, password from signup where email = ?',
        [email]
    );
    return rows[0] ?? null;



}
export async function createUser({ user_name, email, password }: SignupInput) {
    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute<ResultSetHeader>('insert into signup (user_name, email, password) values (?, ?, ?)', [user_name, email, hash])

    return { id: result.insertId, user_name, email };

}