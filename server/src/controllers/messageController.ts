import { Request, Response } from "express";

import Message from "../models/Message";
import Chat from "../models/Chat";


// Send Message
export const sendMessage = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      chatId,
      text,
      image,
      file,
    } = req.body;

    // Get senderId securely from auth middleware
    const senderId = (req as any).user?.id;

    if (!senderId || !chatId) {
      return res.status(400).json({
        success: false,
        message: "Sender and chat required",
      });
    }

    // Create message
    const newMessage = await Message.create({
      senderId,
      chatId,
      text,
      image,
      file,
      delivered: true,
    });

    // Populate sender
    const populatedMessage =
      await Message.findById(newMessage._id)
        .populate(
          "senderId",
          "username email avatar"
        )
        .populate("chatId");

    // Update latest message in chat
    await Chat.findByIdAndUpdate(chatId, {
      latestMessage: newMessage._id,
    });

    res.status(201).json({
      success: true,
      message: populatedMessage,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Get Chat Messages
export const getChatMessages = async (
  req: Request,
  res: Response
) => {
  try {
    const messages = await Message.find({
      chatId: req.params.chatId,
    })
      .populate(
        "senderId",
        "username email avatar"
      )
      .sort({
        createdAt: 1,
      });

    res.status(200).json({
      success: true,
      count: messages.length,
      messages,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Delete Message
export const deleteMessage = async (
  req: Request,
  res: Response
) => {
  try {
    const message =
      await Message.findByIdAndDelete(
        req.params.id
      );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message deleted",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Mark Message As Seen
export const markMessageAsSeen = async (
  req: Request,
  res: Response
) => {
  try {
    const message =
      await Message.findByIdAndUpdate(
        req.params.id,
        {
          seen: true,
        },
        {
          new: true,
        }
      );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};