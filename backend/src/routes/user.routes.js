import express from "express";

const router = express.Router();

import signup from "../controllers/auth/signup.js";
import signin from "../controllers/auth/signin.js";
import { protect } from "../middlewares/auth.middleware.js";
import getUser from "../controllers/auth/getUser.js";

router.get("/me", protect, getUser);
// Signup
router.post("/signup", signup);

// Signin
router.post("/signin", signin);

export default router;