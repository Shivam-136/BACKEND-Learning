import express from "express"
import { authMiddleware } from "../middlewares/auth.middleware.js"
import { followUser, getMe, searctUser } from "../controllers/user.controller.js"

const router = express.Router()

router.get("/getMe",authMiddleware,getMe)
router.patch("/update-profile",authMiddleware)
router.get("searct",authMiddleware,searctUser)
router.patch('/follow/:id',authMiddleware,followUser)

export default router