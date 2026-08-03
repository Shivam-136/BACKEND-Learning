import express from "express"
import { authMiddleware } from "../middlewares/auth.middleware.js"
import { followUser, getFollowers, getMe, searctUser, updateProfile } from "../controllers/user.controller.js"

const router = express.Router()

router.get("/getMe",authMiddleware,getMe)
router.patch("/update-profile",authMiddleware,updateProfile)
router.get("searct",authMiddleware,searctUser)
router.patch('/follow/:id',authMiddleware,followUser)
router.patch('/getfollowers/:id',authMiddleware,getFollowers)

export default router