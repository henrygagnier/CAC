import mongoose, { Schema, Types } from "mongoose";

const ProjectSchema = new Schema(
    {
        userId: { type: Types.ObjectId, ref: "User", required: true },
        city: String,
        inputs: Schema.Types.Mixed, // stores your whole form (city, interests, etc.)
        project: {
            title: String,
            location_hint: String,
            why_it_matters: String,
            steps: [String],
            materials: [String],
            partners: [String],
            impact: {
                metric: String,
                target: String,
            },
            risks_safety: [String],
            pitch: String,
        },
    },
    { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
