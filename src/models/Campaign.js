import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema({
  creator: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  description: String,
  goalAmount: Number,
  deadline: Date,
  totalPledged: { type: Number, default: 0 },
  status: { type: String, default: "active" }
});

export default mongoose.model("Campaign", campaignSchema);
