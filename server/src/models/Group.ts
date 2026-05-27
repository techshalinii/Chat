import mongoose, {
  Document,
  Schema,
} from "mongoose";


// Group Interface
export interface IGroup extends Document {
  groupName: string;

  groupAvatar?: string;

  members: mongoose.Types.ObjectId[];

  admins: mongoose.Types.ObjectId[];

  description?: string;

  createdBy: mongoose.Types.ObjectId;

  createdAt: Date;

  updatedAt: Date;
}


// Group Schema
const groupSchema = new Schema<IGroup>(
  {
    groupName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 50,
    },

    groupAvatar: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
      maxlength: 200,
    },

    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    admins: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);


// Create Model
const Group = mongoose.model<IGroup>(
  "Group",
  groupSchema
);

export default Group;