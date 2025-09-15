// src/app/api/auth/login/route.js
export const runtime = "nodejs";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET =
    process.env.JWT_SECRET || process.env.NEXT_PUBLIC_JWT_SECRET || "dev-secret";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();
    const { email, password } = body || {};

    if (!email || !password) {
      return new Response(
          JSON.stringify({ error: "Email and password are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const cleanEmail = String(email).toLowerCase().trim();

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return new Response(JSON.stringify({ error: "Invalid credentials" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Only block if explicitly inactive
    if (user.active === false) {
      return new Response(
          JSON.stringify({
            error: "Account is deactivated. Please contact support.",
          }),
          { status: 403, headers: { "Content-Type": "application/json" } }
      );
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return new Response(JSON.stringify({ error: "Invalid credentials" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const token = jwt.sign(
        {
          id: user._id.toString(),
          email: user.email,
          username: user.username,
        },
        JWT_SECRET,
        { expiresIn: "30d" }
    );

    return new Response(JSON.stringify({ ok: true, token }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("LOGIN error:", err);
    return new Response(JSON.stringify({ error: "Login failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
