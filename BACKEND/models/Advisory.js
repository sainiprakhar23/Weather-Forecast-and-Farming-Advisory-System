import mongoose from "mongoose";

const advisorySchema = new mongoose.Schema(
  {
    title: String,
    crop: String,
    description: String,
    season: String
  },
  { timestamps: true }
);

export default mongoose.model("Advisory", advisorySchema);
