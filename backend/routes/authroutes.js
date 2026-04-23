import express from "express";
import { registeruser, loginuser, logoutUser } from "../controllers/authcontrollers.js";
import { authmiddleware } from "../middleware/authmiddleware.js";
import {getProfile} from "../controllers/usercontrollers.js"
const router = express.Router();

router.post("/register", registeruser);
router.post("/login", loginuser);
router.post("/logout",logoutUser)
router.get("/me", authmiddleware, getProfile);


export default router;