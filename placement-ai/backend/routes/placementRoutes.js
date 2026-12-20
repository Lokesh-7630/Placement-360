import express from "express";
import { importStudents,getPlacementDashboardStats,getPlacementStudents,updateStudentStatus,getStudentPerformanceAnalytics,getTopPerformingStudents,getBranchPerformanceAnalytics,createFaculty,getFaculty,getFacultyDashboard } from "../controllers/placementController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get(
    "/dashboard-stats",
    protect,
    authorize("placementOfficer", "admin"),
    getPlacementDashboardStats
);
router.get(
    "/students",
    protect,
    authorize("placementOfficer", "admin"),
    getPlacementStudents
);
router.patch(
    "/students/:id/status",
    protect,
    authorize("placementOfficer", "admin"),
    updateStudentStatus
);
router.post(
    "/import-students",
    protect,
    authorize("placementOfficer", "admin"),
    upload.single("file"),
    importStudents
);
router.get(
    "/performance-analytics",
    protect,
    authorize("placementOfficer", "admin"),
    getStudentPerformanceAnalytics
);
router.get(
    "/top-performing-students",
    protect,
    authorize("placementOfficer", "admin"),
    getTopPerformingStudents
);
router.get(
    "/branch-performance",
    protect,
    authorize("placementOfficer", "admin"),
    getBranchPerformanceAnalytics
);



export default router;