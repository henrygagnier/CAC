import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        passwordHash: {
            type: String,
            required: true,
        },
        location: {
            lat: Number,
            lng: Number,
        },
    },
    { timestamps: true }
);

// Reuse existing model if already compiled (Next.js hot reload)
export default mongoose.models.User || mongoose.model("User", UserSchema);
