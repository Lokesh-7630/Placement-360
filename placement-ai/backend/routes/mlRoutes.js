import express from "express";
import { matchSkills } from "../controllers/mlController.js";

const router = express.Router();

router.post("/skill-match", matchSkills);

export default router;