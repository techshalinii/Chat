import { Request, Response } from "express";
import mongoose from "mongoose";

import Chat from "../models/Chat";
import User from "../models/User";


// Create One-to-One Chat
export const createChat = async (
  req: Request,
  res: Response
) => {
  try {
    const { receiverId } = req.body;
    const senderId = (req as any).user?.id;

    if (!senderId || !receiverId) {
      return res.status(400).json({
        success: false,
        message: "Both users are required",
      });
    }

    // Check existing chat
    let existingChat = await Chat.findOne({
      isGroupChat: false,
      members: {
        $all: [senderId, receiverId],
      },
    }).populate("members", "-password");

    if (existingChat) {
      return res.status(200).json({
        success: true,
        chat: existingChat,
      });
    }

    // Create new chat
    const newChat = await Chat.create({
      members: [senderId, receiverId],
      isGroupChat: false,
    });

    const fullChat = await Chat.findById(
      newChat._id
    ).populate("members", "-password");

    res.status(201).json({
      success: true,
      message: "Chat created successfully",
      chat: fullChat,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Get User Chats
export const getUserChats = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = Array.isArray(req.params.userId) 
      ? req.params.userId[0] 
      : req.params.userId;
    
    const chats = await Chat.find({
      members: { $in: [new mongoose.Types.ObjectId(userId)] },
    })
      .populate("members", "-password")
      .populate("latestMessage")
      .sort({
        updatedAt: -1,
      });

    res.status(200).json({
      success: true,
      chats,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Get Single Chat
export const getSingleChat = async (
  req: Request,
  res: Response
) => {
  try {
    const chat = await Chat.findById(
      req.params.id
    )
      .populate("members", "-password")
      .populate("latestMessage");

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    res.status(200).json({
      success: true,
      chat,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Create Group Chat
export const createGroupChat = async (
  req: Request,
  res: Response
) => {
  try {
    const { groupName, members, groupAvatar } =
      req.body;

    if (!groupName || !members) {
      return res.status(400).json({
        success: false,
        message: "Group name and members required",
      });
    }

    const groupChat = await Chat.create({
      groupName,
      groupAvatar,
      members,
      isGroupChat: true,
    });

    const fullGroup = await Chat.findById(
      groupChat._id
    ).populate("members", "-password");

    res.status(201).json({
      success: true,
      message: "Group created successfully",
      chat: fullGroup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Add Member to Group
export const addGroupMember = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.body;

    const updatedGroup =
      await Chat.findByIdAndUpdate(
        req.params.id,
        {
          $push: {
            members: userId,
          },
        },
        {
          new: true,
        }
      ).populate("members", "-password");

    res.status(200).json({
      success: true,
      message: "Member added",
      chat: updatedGroup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Remove Member from Group
export const removeGroupMember = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.body;

    const updatedGroup =
      await Chat.findByIdAndUpdate(
        req.params.id,
        {
          $pull: {
            members: userId,
          },
        },
        {
          new: true,
        }
      ).populate("members", "-password");

    res.status(200).json({
      success: true,
      message: "Member removed",
      chat: updatedGroup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};