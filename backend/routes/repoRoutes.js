import express from "express";

import { getRepositories } from "../controllers/repoController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected route - list the logged-in user's repositories
router.get("/", authMiddleware, getRepositories);

export default router;
