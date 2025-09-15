// src/models/User.js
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
        // optional, set on registration if the user allows geolocation
        location: {
            lat: { type: Number },
            lng: { type: Number },
            updatedAt: { type: Date },
        },
        active: { type: Boolean, default: true },
        // location, etc.
    }, { timestamps: true });

// Note: rely on `unique: true` for indexes; don't call schema.index(...) again.
export default mongoose.models.User || mongoose.model("User", UserSchema);
