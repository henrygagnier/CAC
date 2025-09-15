// src/app/api/auth/register/route.js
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
    const { username, email, password, location } = body || {};

    if (!username || !email || !password) {
      return new Response(
          JSON.stringify({ error: "Username, email, and password are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const cleanUsername = String(username).trim();
    const cleanEmail = String(email).toLowerCase().trim();

    // Check uniqueness on username OR email
    const existing = await User.findOne({
      $or: [{ username: cleanUsername }, { email: cleanEmail }],
    }).lean();

    if (existing) {
      const which =
          existing.email?.toLowerCase() === cleanEmail ? "Email" : "Username";
      return new Response(
          JSON.stringify({ error: `${which} already in use` }),
          { status: 409, headers: { "Content-Type": "application/json" } }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const userDoc = await User.create({
      username: cleanUsername,
      email: cleanEmail,
      passwordHash,
      active: true, // ensure new users are active
      location:
          location &&
          typeof location.lat === "number" &&
          typeof location.lng === "number"
              ? { lat: location.lat, lng: location.lng, updatedAt: new Date() }
              : undefined,
    });

    const token = jwt.sign(
        {
          id: userDoc._id.toString(),
          email: userDoc.email,
          username: userDoc.username,
        },
        JWT_SECRET,
        { expiresIn: "30d" }
    );

    return new Response(
        JSON.stringify({
          ok: true,
          token,
          user: {
            id: userDoc._id.toString(),
            username: userDoc.username,
            email: userDoc.email,
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("REGISTER error:", err);
    return new Response(JSON.stringify({ error: "Registration failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
