import { Request, Response } from "express";

import Chat from "../models/Chat";


// Create Group
export const createGroup = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      groupName,
      members,
      groupAvatar,
    } = req.body;

    if (!groupName || !members) {
      return res.status(400).json({
        success: false,
        message:
          "Group name and members are required",
      });
    }

    if (members.length < 2) {
      return res.status(400).json({
        success: false,
        message:
          "At least 2 members required",
      });
    }

    const group = await Chat.create({
      groupName,
      members,
      groupAvatar,
      isGroupChat: true,
    });

    const populatedGroup =
      await Chat.findById(group._id)
        .populate(
          "members",
          "username email avatar"
        );

    res.status(201).json({
      success: true,
      message: "Group created successfully",
      group: populatedGroup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Get All Groups
export const getAllGroups = async (
  req: Request,
  res: Response
) => {
  try {
    const groups = await Chat.find({
      isGroupChat: true,
    })
      .populate(
        "members",
        "username email avatar"
      )
      .sort({
        updatedAt: -1,
      });

    res.status(200).json({
      success: true,
      count: groups.length,
      groups,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Get Single Group
export const getSingleGroup = async (
  req: Request,
  res: Response
) => {
  try {
    const group = await Chat.findById(
      req.params.id
    ).populate(
      "members",
      "username email avatar"
    );

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found",
      });
    }

    res.status(200).json({
      success: true,
      group,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Add Member
export const addMemberToGroup = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.body;

    const updatedGroup =
      await Chat.findByIdAndUpdate(
        req.params.id,
        {
          $addToSet: {
            members: userId,
          },
        },
        {
          new: true,
        }
      ).populate(
        "members",
        "username email avatar"
      );

    if (!updatedGroup) {
      return res.status(404).json({
        success: false,
        message: "Group not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Member added successfully",
      group: updatedGroup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Remove Member
export const removeMemberFromGroup =
  async (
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
        ).populate(
          "members",
          "username email avatar"
        );

      if (!updatedGroup) {
        return res.status(404).json({
          success: false,
          message: "Group not found",
        });
      }

      res.status(200).json({
        success: true,
        message:
          "Member removed successfully",
        group: updatedGroup,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };


// Update Group
export const updateGroup = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      groupName,
      groupAvatar,
    } = req.body;

    const updatedGroup =
      await Chat.findByIdAndUpdate(
        req.params.id,
        {
          groupName,
          groupAvatar,
        },
        {
          new: true,
        }
      ).populate(
        "members",
        "username email avatar"
      );

    if (!updatedGroup) {
      return res.status(404).json({
        success: false,
        message: "Group not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Group updated successfully",
      group: updatedGroup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// Delete Group
export const deleteGroup = async (
  req: Request,
  res: Response
) => {
  try {
    const deletedGroup =
      await Chat.findByIdAndDelete(
        req.params.id
      );

    if (!deletedGroup) {
      return res.status(404).json({
        success: false,
        message: "Group not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Group deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};