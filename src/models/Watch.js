
import mongoose from "mongoose";

const WatchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String }, // optional image URL
  },
  { timestamps: true }
);

export default mongoose.models.Watch || mongoose.model("Watch", WatchSchema);
