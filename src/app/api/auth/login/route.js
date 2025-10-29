import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

const JWT_SECRET =
    process.env.JWT_SECRET ||
    process.env.NEXT_PUBLIC_JWT_SECRET ||
    "dev-secret";

export async function POST(req) {
    try {
        await connectDB();

        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }
            );
        }

        // find user by email (your login/page.jsx sends email, not username)
        const user = await User.findOne({ email: email.toLowerCase().trim() });

        if (!user) {
            // no such email
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // compare password
        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) {
            // wrong password
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // build JWT
        const token = jwt.sign(
            {
                id: user._id.toString(),
                email: user.email,
                username: user.username,
            },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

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
        console.error("LOGIN ERROR:", err);
        return NextResponse.json(
            { error: "Login failed" },
            { status: 500 }
        );
    }
}
