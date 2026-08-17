import express from "express"
import { authMiddleware } from "../middlewares/auth.middleware.js"
import { followUser, getFollowers, getMe, searctUser, unfollowUser, updateProfile, updateProfilePicture } from "../controllers/user.controller.js"

const router = express.Router()

router.get("/getMe",authMiddleware,getMe)
router.patch("/update-profile",authMiddleware,updateProfile)
router.get("searct",authMiddleware,searctUser)
router.patch('/follow/:id',authMiddleware,followUser)
router.patch('/unfollow/:id',authMiddleware,unfollowUser)
router.get('/:id/followers',authMiddleware,getFollowers)
router.patch('/update-profile-pic',authMiddleware,upload.single("profile_pic"),updateProfilePicture)


export default router