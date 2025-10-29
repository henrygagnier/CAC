import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

const JWT_SECRET =
    process.env.JWT_SECRET ||
    process.env.NEXT_PUBLIC_JWT_SECRET ||
    "dev-secret"; // fallback for local dev (match lib/auth.js warning)

export async function POST(req) {
    try {
        // connect to Mongo
        await connectDB();

        // read body
        const { username, email, password, location } = await req.json();

        // basic validation
        if (!username || !email || !password) {
            return NextResponse.json(
                { error: "Missing username, email, or password" },
                { status: 400 }
            );
        }

        // check if user exists already
        const existing = await User.findOne({
            $or: [{ email: email.toLowerCase().trim() }, { username: username.trim() }],
        });

        if (existing) {
            return NextResponse.json(
                { error: "Username or email already in use" },
                { status: 400 }
            );
        }

        // hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // save user
        const user = await User.create({
            username: username.trim(),
            email: email.toLowerCase().trim(),
            passwordHash,
            location: location || undefined,
        });

        // create JWT
        const token = jwt.sign(
            {
                id: user._id.toString(),
                email: user.email,
                username: user.username,
            },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        // send back token so frontend can localStorage.setItem("token", data.token)
        return NextResponse.json(
            {
                token,
                user: {
                    id: user._id.toString(),
                    username: user.username,
                    email: user.email,
                    location: user.location || null,
                },
            },
            { status: 200 }
        );
    } catch (err) {
        console.error("REGISTER ERROR:", err);
        return NextResponse.json(
            { error: "Registration failed" },
            { status: 500 }
        );
    }
}
