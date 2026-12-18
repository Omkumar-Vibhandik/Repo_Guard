import express from "express";

import {
  githubLogin,
  githubCallback,
  getMe,
  logout,
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GitHub OAuth routes
router.get("/github", githubLogin);
router.get("/github/callback", githubCallback);

// Protected route - get logged-in user
router.get("/me", authMiddleware, getMe);

// Protected route - logout
router.post("/logout", authMiddleware, logout);

export default router;
