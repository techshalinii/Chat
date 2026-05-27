import { Request, Response } from "express";

import User from "../models/User";


// Get All Users
export const getAllUsers = async (
  req: Request,
  res: Response
) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Get Single User
export const getSingleUser = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await User.findById(
      req.params.id
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Update User Profile
export const updateUserProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const { username, bio, avatar } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        username,
        bio,
        avatar,
      },
      {
        new: true,
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Delete User
export const deleteUser = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await User.findByIdAndDelete(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Search Users
export const searchUsers = async (
  req: Request,
  res: Response
) => {
  try {
    const searchQuery = Array.isArray(req.query.search) 
      ? req.query.search[0] 
      : (req.query.search as string | undefined);
    
    const keyword = searchQuery && typeof searchQuery === 'string'
      ? {
          username: {
            $regex: searchQuery,
            $options: "i",
          },
        }
      : {};

    const users = await User.find(keyword).select(
      "-password"
    );

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};