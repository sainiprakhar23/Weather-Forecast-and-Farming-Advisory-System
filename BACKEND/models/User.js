import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["farmer", "admin"],
      default: "farmer"
    },
    location: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
