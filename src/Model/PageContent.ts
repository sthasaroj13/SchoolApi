import { RowDataPacket } from "mysql2";

export interface pageContentProps extends RowDataPacket {
    id: number
    page_key: string
    title: string;
    description: string
    image_path: string | null
    updated_at: Date
    image_public_id: string | null;
}