import { NextResponse } from "next/server";
import { Types } from "mongoose";
import connectDB from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";
import Project from "@/models/Project";

export async function POST(req) {
    try {
        await connectDB();

        const user = getUserFromAuthHeader(req);
        if (!user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { city, inputs, project } = await req.json();

        if (!project?.title) {
            return NextResponse.json({ error: "Missing project data" }, { status: 400 });
        }

        const userId = Types.ObjectId.isValid(user.id) ? new Types.ObjectId(user.id) : null;
        if (!userId) return NextResponse.json({ error: "Bad user id" }, { status: 400 });

        const doc = await Project.create({
            userId,
            city: city || inputs?.city || "",
            inputs: inputs || {},
            project,
        });

        return NextResponse.json({ ok: true, id: doc._id.toString() }, { status: 200 });
    } catch (err) {
        console.error("SAVE PROJECT ERROR:", err);
        return NextResponse.json({ error: "Save failed" }, { status: 500 });
    }
}
