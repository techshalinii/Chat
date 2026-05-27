import mongoose, {
  Document,
  Schema,
} from "mongoose";


// Message Interface
export interface IMessage extends Document {
  senderId: mongoose.Types.ObjectId;

  chatId: mongoose.Types.ObjectId;

  text?: string;

  image?: string;

  file?: string;

  delivered: boolean;

  seen: boolean;

  createdAt: Date;

  updatedAt: Date;
}


// Message Schema
const messageSchema =
  new Schema<IMessage>(
    {
      senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      chatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chat",
        required: true,
      },

      text: {
        type: String,
        default: "",
        trim: true,
      },

      image: {
        type: String,
        default: "",
      },

      file: {
        type: String,
        default: "",
      },

      delivered: {
        type: Boolean,
        default: false,
      },

      seen: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,
    }
  );


// Create Model
const Message = mongoose.model<IMessage>(
  "Message",
  messageSchema
);

export default Message;