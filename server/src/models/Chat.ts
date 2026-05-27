import mongoose, {
  Document,
  Schema,
} from "mongoose";


// Chat Interface
export interface IChat extends Document {
  members: mongoose.Types.ObjectId[];

  latestMessage?: mongoose.Types.ObjectId;

  isGroupChat: boolean;

  groupName?: string;

  groupAvatar?: string;

  createdAt: Date;

  updatedAt: Date;
}


// Chat Schema
const chatSchema = new Schema<IChat>(
  {
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    latestMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
    },

    isGroupChat: {
      type: Boolean,
      default: false,
    },

    groupName: {
      type: String,
      default: "",
      trim: true,
    },

    groupAvatar: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);


// Create Model
const Chat = mongoose.model<IChat>(
  "Chat",
  chatSchema
);

export default Chat;