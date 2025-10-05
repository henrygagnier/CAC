import mongoose from "mongoose";

const RepairReportSchema = new mongoose.Schema(
  {
    image: {
      data: Buffer, // Store image as binary data
      contentType: String, // e.g., 'image/jpeg', 'image/png'
    },
    imageUrl: {
      type: String, // Optional: for Base64 URL
      required: false,
    },
    category: {
      type: String,
      enum: ["sidewalk", "streetlight", "swing", "other"],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      address: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    status: {
      type: String,
      enum: ["reported", "in-progress", "completed"],
      default: "reported",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    aiConfidence: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Add method to get Base64 image URL
RepairReportSchema.methods.getImageUrl = function () {
  if (this.image && this.image.data) {
    return `data:${this.image.contentType};base64,${this.image.data.toString(
      "base64"
    )}`;
  }
  return null;
};

export default mongoose.models.RepairReport ||
  mongoose.model("RepairReport", RepairReportSchema);
