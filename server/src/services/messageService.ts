import Message from "../models/Message";
import Chat from "../models/Chat";


// Send Message Service
export const sendMessageService =
  async (
    senderId: string,
    chatId: string,
    text?: string,
    image?: string,
    file?: string
  ) => {
    // Create message
    const newMessage =
      await Message.create({
        senderId,
        chatId,
        text,
        image,
        file,
        delivered: true,
      });

    // Populate sender
    const populatedMessage =
      await Message.findById(
        newMessage._id
      )
        .populate(
          "senderId",
          "username email avatar"
        )
        .populate("chatId");

    // Update latest message
    await Chat.findByIdAndUpdate(
      chatId,
      {
        latestMessage:
          newMessage._id,
      }
    );

    return populatedMessage;
  };


// Get Chat Messages Service
export const getChatMessagesService =
  async (chatId: string) => {
    const messages =
      await Message.find({
        chatId,
      })
        .populate(
          "senderId",
          "username email avatar"
        )
        .sort({
          createdAt: 1,
        });

    return messages;
  };


// Delete Message Service
export const deleteMessageService =
  async (
    messageId: string
  ) => {
    const deletedMessage =
      await Message.findByIdAndDelete(
        messageId
      );

    if (!deletedMessage) {
      throw new Error(
        "Message not found"
      );
    }

    return deletedMessage;
  };


// Mark Message As Seen Service
export const markMessageSeenService =
  async (
    messageId: string
  ) => {
    const updatedMessage =
      await Message.findByIdAndUpdate(
        messageId,
        {
          seen: true,
        },
        {
          new: true,
        }
      );

    if (!updatedMessage) {
      throw new Error(
        "Message not found"
      );
    }

    return updatedMessage;
  };