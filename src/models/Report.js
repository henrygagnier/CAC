// src/models/Report.js
import mongoose from "mongoose";

const ReportSchema = new mongoose.Schema(
    {
            userId: { type: String, required: true, index: true },
            type: { type: String, enum: ["litter", "noise", "pollution"], required: true },
            city: { type: String, default: "" },
            place: { type: String, default: "" },
            notes: { type: String, default: "" },
            lat: Number,
            lng: Number,
            photoUrl: String,
            status: { type: String, default: "new" },
    },
    { timestamps: true }
);

export default mongoose.models.Report || mongoose.model("Report", ReportSchema);
