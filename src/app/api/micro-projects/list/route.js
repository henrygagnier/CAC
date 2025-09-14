// src/app/api/micro-projects/list/route.js
import dbConnect from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";
import Project from "@/models/Project";

export async function GET(req) {
    try {
        const user = getUserFromAuthHeader(req);
        if (!user?.id) {
            return new Response(JSON.stringify({ error: "Unauthorized" }), {
                status: 401,
                headers: { "Content-Type": "application/json" },
            });
        }

        await dbConnect();
        const items = await Project.find({ userId: user.id })
            .sort({ createdAt: -1 })
            .lean();

        return new Response(JSON.stringify({ items }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (e) {
        console.error("LIST projects error:", e);
        return new Response(JSON.stringify({ error: "Failed to list projects" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
