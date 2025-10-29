import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";
import Project from "@/models/Project";

export async function GET(req) {
    try {
        await connectDB();

        const user = getUserFromAuthHeader(req);
        if (!user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const items = await Project.find({ userId: user.id }).sort({ createdAt: -1 }).lean();

        return NextResponse.json({
            items: items.map((d) => ({
                _id: d._id.toString(),
                city: d.city || "",
                inputs: d.inputs || {},
                project: d.project || {},
                createdAt: d.createdAt,
            })),
        });
    } catch (err) {
        console.error("LIST PROJECTS ERROR:", err);
        return NextResponse.json({ error: "Failed to load" }, { status: 500 });
    }
}
