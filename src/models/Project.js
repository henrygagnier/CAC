// src/models/Project.js
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true, index: true },
        city: { type: String, default: "" },
        // form inputs used to generate (city, interests, timeAvailable, etc.)
        inputs: { type: Object, default: {} },
        // one chosen micro-project object returned by the generator
        project: {
            title: { type: String, default: "" },
            why_it_matters: { type: String, default: "" },
            location_hint: { type: String, default: "" },
            steps: { type: [String], default: [] },
            materials: { type: [String], default: [] },
            partners: { type: [String], default: [] },
            impact: {
                metric: { type: String, default: "" },
                target: { type: Number, default: 0 },
            },
            risks_safety: { type: [String], default: [] },
            pitch: { type: String, default: "" },
        },
    },
    { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
