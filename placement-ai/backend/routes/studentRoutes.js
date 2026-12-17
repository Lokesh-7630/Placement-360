
import express from "express";

import {
    createStudent,
    getStudentDashboard,
    updateStudentProfile
} from "../controllers/studentController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", createStudent);

router.get(
    "/me/dashboard",
    protect,
    authorize("student"),
    getStudentDashboard
);

// Update student profile
router.put(
    "/me/profile",
    protect,
    authorize("student"),
    updateStudentProfile
);

export default router;
