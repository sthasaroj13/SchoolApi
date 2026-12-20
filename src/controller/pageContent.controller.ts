import { Request, Response } from "express";
import { AllowedPages, createPage, findPage, removeFile, updatePage } from "../service/pageContent.service";
import { pageContentProps } from "../Model/PageContent";
import { deleteImage, savedImage, uploadImage } from "../utils/cloudinary";
const toDto = (pageKey: string, row: pageContentProps | null) => ({
    pageKey,
    title: row?.title ?? "",
    description: row?.description ?? "",
    imageUrl: row?.image_path ?? null,
});
export async function createPageContent(req: Request, res: Response) {
    const pageKey = String(req.params.pageKey)
    let image: savedImage | undefined
    try {
        const description = String(req.body?.description ?? "").trim();
        const title = String(req.body?.title ?? " ").trim()
        console.log("pageKey:", pageKey, "| title:", req.body?.title, "| body:", req.body, "| allowed:", AllowedPages);
        if (!AllowedPages.includes(pageKey) || !title) {
            return res.status(400).json({ message: "Valid page and title are required" });
        }

        if (await findPage(pageKey)) {
            return res.status(409).json({ message: "Page already exists, use update" });
        }
        if (req.file) image = await uploadImage(req.file.buffer);

        const row = await createPage(pageKey, title, description, image)
        return res.status(201).json(toDto(pageKey, row))
    } catch (error) {
        if (image) await deleteImage(image.publicId)
        console.error("Error getting page:", error);
        return res.status(500).json({ message: "Internal server error" });

    }

}

export async function getpage(req: Request, res: Response) {
    try {
        const pageKey = String(req.params.pageKey)
        if (!AllowedPages.includes(pageKey)) {
            return res.status(404).json({ message: "Unknown page" });
        }
        return res.json(toDto(pageKey, await findPage(pageKey)));
    } catch (error) {
        console.error("Error getting page:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

}

export async function updatePageContent(req: Request, res: Response) {
    const pageKey = String(req.params.pageKey);
    let image: savedImage | undefined


    try {
        const title = String(req.body?.title ?? "").trim();
        const description = String(req.body?.description ?? "").trim();
        if (!AllowedPages.includes(pageKey) || !title) {
            return res.status(400).json({ message: "Valid page and title are required" });
        }
        const existing = await findPage(pageKey);
        if (!existing) {
            return res.status(404).json({ message: "Page not found, create it first" });
        }
        if (req.file) image = await uploadImage(req.file.buffer);

        const row = await updatePage(pageKey, title, description, image, existing);
        return res.json(toDto(pageKey, row));
    } catch (error) {
        if (image) await deleteImage(image.publicId)
        console.error("Error updating page:", error);
        return res.status(500).json({ message: "Internal server error" });

    }
}