import { v2 as cloudinary } from "cloudinary"
import "dotenv/config"
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,

})

export type savedImage = { url: string; publicId: string }
export function uploadImage(buffer: Buffer, folder = "school"): Promise<savedImage> {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder, resource_type: "image" },
            (err, result) => {
                if (err || !result) return reject(err ?? new Error("Upload failed"));
                resolve({ url: result.secure_url, publicId: result.public_id });
            }
        )
        stream.end(buffer);

    })

}
export async function deleteImage(publicId?: string | null) {
    if (!publicId) return;
    const result = await cloudinary.uploader.destroy(publicId);
    console.log("destroy:", publicId, result);
}