import express from "express";
import { importStudents } from "../controllers/placementController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
    "/import-students",
    protect,
    authorize("placementOfficer", "admin"),
    upload.single("file"),
    importStudents
);

export default router;