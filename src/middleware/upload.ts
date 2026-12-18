import path from "path"
import fs from "fs"
import multer from "multer";
import { NextFunction, Request, Response } from "express";

export const uploadDir = path.join(process.cwd(), "upload")

fs.mkdirSync(uploadDir, {recursive: true})
const allowTypes =["image/png", "image/jpeg", "image/webp"];
const upload = multer({
    storage:  multer.diskStorage({
        destination:(_req , _file ,cb) =>cb(null , uploadDir),
        filename:(_req, file , cd)=>
            cd(null , crypto.randomUUID() + path.extname(file.originalname).toLowerCase())
    }),
    limits:{fileSize : 5*1024*1024}, // 5MB
fileFilter:(_req , file ,cb)=>
    allowTypes.includes(file.mimetype) ? cb(null , true) : cb(new Error("Only PNG, JPEG or WebP images are allowed"))
}).single("image")

export function handleUpload(req: Request , res:Response , next:NextFunction){
    upload(req, res,(err)=>{
        if(err) return res.status(400).json({message: err.message})
            next()
    })
}