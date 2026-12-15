import mongoose, { Document, Schema } from "mongoose";

// User document structure
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
}

// User schema
const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
  },
  {
    timestamps: true,
  },
);

// User model
const User = mongoose.model<IUser>("User", userSchema);
export default User;
