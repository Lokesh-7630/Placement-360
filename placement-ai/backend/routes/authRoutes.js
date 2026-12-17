
import express from "express";
import { registerStudent ,loginUser} from "../controllers/authController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student Registration
router.post("/register", registerStudent);
router.post("/login", loginUser);
// Verify logged-in user
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "Authentication successful",
        user: req.user
    });
});

// Placement Officer / Admin only
router.get(
    "/admin-test",
    protect,
    authorize("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Admin access granted"
        });
    }
);
export default router;
