import { Router } from "express";
import {

    createPageContent,
    getpage,
    updatePageContent,
} from "../controller/pageContent.controller";
import { requireAuth } from "../middleware/auth";
import { handleUpload } from "../middleware/upload";

const router = Router();

router.get("/:pageKey", getpage)
router.post("/:pageKey", requireAuth, handleUpload, createPageContent);
router.put("/:pageKey", requireAuth, handleUpload, updatePageContent);

export default router;