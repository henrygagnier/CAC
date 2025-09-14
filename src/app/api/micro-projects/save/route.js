// src/app/api/micro-projects/save/route.js
import dbConnect from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";
import Project from "@/models/Project";

export async function POST(req) {
    try {
        const user = getUserFromAuthHeader(req);
        if (!user?.id) {
            return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
        }

        await dbConnect();
        const { city, inputs, project } = await req.json();

        if (!project || !city) {
            return new Response(JSON.stringify({ error: "city and project are required" }), { status: 400 });
        }

        const doc = await Project.create({
            userId: user.id,
            city,
            inputs,
            project,
        });

        return new Response(JSON.stringify({ ok: true, id: doc._id }), {
            headers: { "Content-Type": "application/json" },
            status: 200,
        });
    } catch (err) {
        console.error("save error:", err);
        return new Response(JSON.stringify({ error: "Failed to save project" }), { status: 500 });
    }
}
