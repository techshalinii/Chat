import Chat from "../models/Chat";


// Create Private Chat Service
export const createChatService =
  async (
    senderId: string,
    receiverId: string
  ) => {
    // Check existing chat
    let existingChat =
      await Chat.findOne({
        isGroupChat: false,

        members: {
          $all: [
            senderId,
            receiverId,
          ],
        },
      }).populate(
        "members",
        "-password"
      );

    if (existingChat) {
      return existingChat;
    }

    // Create new chat
    const newChat =
      await Chat.create({
        members: [
          senderId,
          receiverId,
        ],

        isGroupChat: false,
      });

    const fullChat =
      await Chat.findById(
        newChat._id
      ).populate(
        "members",
        "-password"
      );

    return fullChat;
  };


// Get User Chats Service
export const getUserChatsService =
  async (userId: string) => {
    const chats =
      await Chat.find({
        members: userId,
      })
        .populate(
          "members",
          "-password"
        )
        .populate(
          "latestMessage"
        )
        .sort({
          updatedAt: -1,
        });

    return chats;
  };


// Get Single Chat Service
export const getSingleChatService =
  async (chatId: string) => {
    const chat =
      await Chat.findById(
        chatId
      )
        .populate(
          "members",
          "-password"
        )
        .populate(
          "latestMessage"
        );

    if (!chat) {
      throw new Error(
        "Chat not found"
      );
    }

    return chat;
  };


// Create Group Chat Service
export const createGroupChatService =
  async (
    groupName: string,
    members: string[],
    groupAvatar?: string
  ) => {
    const groupChat =
      await Chat.create({
        groupName,

        members,

        groupAvatar,

        isGroupChat: true,
      });

    const populatedGroup =
      await Chat.findById(
        groupChat._id
      ).populate(
        "members",
        "-password"
      );

    return populatedGroup;
  };


// Add Member To Group Service
export const addGroupMemberService =
  async (
    chatId: string,
    userId: string
  ) => {
    const updatedGroup =
      await Chat.findByIdAndUpdate(
        chatId,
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
        "-password"
      );

    if (!updatedGroup) {
      throw new Error(
        "Group not found"
      );
    }

    return updatedGroup;
  };


// Remove Member From Group Service
export const removeGroupMemberService =
  async (
    chatId: string,
    userId: string
  ) => {
    const updatedGroup =
      await Chat.findByIdAndUpdate(
        chatId,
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
        "-password"
      );

    if (!updatedGroup) {
      throw new Error(
        "Group not found"
      );
    }

    return updatedGroup;
  };