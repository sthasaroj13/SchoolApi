import path from "path";
import { pool } from "../db";
import { pageContentProps } from "../Model/PageContent";
import fs from "fs/promises"
import { uploadDir } from "../middleware/upload";
import { ResultSetHeader } from "mysql2";
import { deleteImage, savedImage } from "../utils/cloudinary";
export const AllowedPages = ["introduction", "vision", "ourmission"]

export async function findPage(pageKey: string): Promise<pageContentProps | null> {
    const [rows] = await pool.query<pageContentProps[]>(
        "SELECT id, page_key, title, description, image_path, image_public_id, updated_at FROM pageContent WHERE page_key = ? LIMIT 1",
        [pageKey],
    );
    return rows[0] ?? null;
}
export async function removeFile(fileName: string) {
    await fs.unlink(path.join(uploadDir, fileName)).catch(() => { });
}
export async function createPage(
    pageKey: string,
    title: string,
    description: string,
    image?: savedImage,
) {
    await pool.query<ResultSetHeader>(
        "INSERT INTO pageContent (page_key, title, description, image_path, image_public_id) VALUES (?, ?, ?, ?, ?)",
        [pageKey, title, description, image?.url ?? null, image?.publicId ?? null],
    );
    return findPage(pageKey);
}
export async function updatePage(pageKey: string, title: string, description: string, newImage: savedImage | undefined, existing: pageContentProps) {
    await pool.query<ResultSetHeader>(
        "UPDATE pageContent SET title = ?, description = ?, image_path = ?, image_public_id = ? WHERE page_key = ?",
        [title, description, newImage?.url ?? existing.image_path,
            newImage?.publicId ?? existing.image_public_id, pageKey],
    );
    if (newImage) await deleteImage(existing.image_public_id);
    return findPage(pageKey);
}