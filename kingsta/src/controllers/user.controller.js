import { response } from "express";
import UserModel from "../models/user.model.js"
import { sendFiles } from "../services/storage.service.js";
import { Profiler } from "react";

export const getMe = async (req, res) => {
    try {
        const user = await UserModel.findById(req.user.id).select(-password)

        if (!user) return res.status(404).json({
            message: false,
            success: "User not found"
        })

        return res.status(200).json({
            success: true,
            message: "User found successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export const updateProfile = async (req, res) => {
    const { username, fullName, mobile, dob, bio } = req.body

    const updateData = {}
    if (username) updateData.username = username
    if (fullName) updateData.fullName = fullName
    if (mobile) updateData.mobile = mobile
    if (dob) updateData.dob = dob
    if (bio) updateData.bio = bio

    const updatedUser = await UserModel.findByIdAndUpdate(req.user.id, updateData, {
        new: true
    })

    if (!updatedUser) return res.status(400).json({
        success: false,
        message: "user not found"
    })

    return res.status(200).json({
        success: true,
        message: "user profile update successfully",
        updatedUser
    })
}

 export const getUserProfile = async (req,res) =>{
    try {
        const {username} = req.params

    const user = await UserModel.findOne({username}).select("-password")
    if(!user) return res.status(400).json({
        success:false,
        message:"user not found"
    })

    return res.status(200).json({
        success:true,
        message:"user found successfully",
        user
    })
    } catch (error) {
         return res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
         })
    }
}

export const searctUser = async (req, res) => {
    const { query } = req.query

    if (!query)
        return res.status(400).json({
            success: false,
            message: "search query requred"
        })

    const user = await UserModel.find({
        $or: [
            { username: { "$regex": query, "$options": "i" } },
            { fullName: { "$regex": query, "$options": "i" } },
        ]
    }).select("username fullName profile_pic")

    if (user.length == 0)
        return res.status(404).json({
            success: false,
            message: "user not found",
        })

    return res.status(200).json({
        success: true,
        message: "user fatched successfully",
        user
    })
}

export const followUser = async (req, res) => {
    const targetUserId = req.params.id;

    if (targetUserId === req.user.id) {
        return res.status(400).json({
            success: false,
            message: "You cannot follow yourself",
        });
    }

    const loggedInUser = await UserModel.findById(req.user.id);
    const targetUser = await UserModel.findById(targetUserId);

    if (!targetUser) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    const alreadyExist = loggedInUser.followings.includes(targetUserId);

    if (alreadyExist) {
        return res.status(400).json({
            success: false,
            message: "You already follow this user",
        });
    }

    loggedInUser.followings.push(targetUserId);
    targetUser.followers.push(req.user.id);

    await loggedInUser.save();
    await targetUser.save();

    return res.status(200).json({
        success: true,
        message: "User followed successfully",
        targetUser,
        loggedInUser,
    });
};

export const unfollowUser = async (req,res)=>{

  const targetUserId = req.params.id

  if(req.user.id === targetUserId) return res.status(400).json({
    success:false,
    message:"you cannot unfollow youself"
  })

  const loggedInUser = await UserModel.findById(req.user.id)
  const targetUser = await UserModel.findById(targetUserId)

  if(!targetUser) return res.status(404).json({
    success:false,
    message:"user not found"
  })

  const alreadyExist = loggedInUser.followings.includes(targetUserId)

  if(!alreadyExist) return res.status(400).json({
    success:false,
    message:"you did not follow this user"
  })

  loggedInUser.followings.pull(targetUserId)
  targetUser.followers.pull(req.user.id)

  loggedInUser.save()
  targetUser.save()

  return res.status(200).json({
    success:true,
    message:"user unfollowed successfully",
    loggedInUser,
    targetUser
  })

};

export const getFollowers = async (req, res) => {
    try {
        const targetUserId = req.params.id;

        if (!targetUserId) {
            return res.status(400).json({
                success: false,
                message: "Id is required"
            });
        }

        const user = await UserModel.findById(targetUserId).populate(
            "followers",
            "username fullName profile_pic"
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Followers fetched successfully",
            followers: user.followers,
            count: user.followers.length
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const updateProfilePicture = async (req,res)=>{
    const file = req.file
    console.log(file)
    if(!file) return res.status(400).json({
        success:false,
        message:"file is required"
    })

    const user = await UserModel.findById(req.user.id)

    if(!user) return res.status(404).json({
        success:false,
        message:"user not found"
    })

    const uploadeFile = await sendFiles(file.buffer,file.originalname)

    user.profile_pic = uploadeFile.url

    await user.save()

    return res.status(200).json({
        success:true,
        message:"profile pic update successfully",
        user
    })

}