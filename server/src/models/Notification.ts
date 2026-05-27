import mongoose, {
  Document,
  Schema,
} from "mongoose";


// Notification Interface
export interface INotification
  extends Document {
  senderId: mongoose.Types.ObjectId;

  receiverId: mongoose.Types.ObjectId;

  chatId?: mongoose.Types.ObjectId;

  message?: string;

  type: string;

  isRead: boolean;

  createdAt: Date;

  updatedAt: Date;
}


// Notification Schema
const notificationSchema =
  new Schema<INotification>(
    {
      senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      chatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chat",
      },

      message: {
        type: String,
        default: "",
      },

      type: {
        type: String,
        enum: [
          "message",
          "group",
          "mention",
          "call",
        ],
        default: "message",
      },

      isRead: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,
    }
  );


// Create Model
const Notification =
  mongoose.model<INotification>(
    "Notification",
    notificationSchema
  );

export default Notification;