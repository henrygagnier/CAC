// src/app/api/community/signals/route.js
import dbConnect from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";
import Report from "@/models/Report";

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

        const { searchParams } = new URL(req.url);
        const city = (searchParams.get("city") || "").trim();

        // Your reports (optionally filtered by city)
        const myQuery = { userId: user.id };
        if (city) myQuery.city = city;
        const my = await Report.find(myQuery).sort({ createdAt: -1 }).lean();

        // City-wide reports (everyone’s), optionally filtered by city
        const cityQuery = {};
        if (city) cityQuery.city = city;
        const cityAll = await Report.find(cityQuery).sort({ createdAt: -1 }).lean();

        // Simple dedupe: keep city reports not identical to yours by place/type/notes
        const myKeys = new Set(my.map((r) => `${r.type}|${r.place}|${r.notes}`));
        const cityOthers = cityAll.filter((r) => !myKeys.has(`${r.type}|${r.place}|${r.notes}`));

        return new Response(JSON.stringify({ my, city: cityOthers }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (e) {
        console.error("GET signals error:", e);
        return new Response(JSON.stringify({ error: "Failed to load signals" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}

export async function POST(req) {
    try {
        const user = getUserFromAuthHeader(req);
        if (!user?.id) {
            return new Response(JSON.stringify({ error: "Unauthorized" }), {
                status: 401,
                headers: { "Content-Type": "application/json" },
            });
        }

        await dbConnect();
        const { type, city, place, notes, photoUrl, lat, lng } = await req.json();

        if (!type || !["litter", "noise", "pollution"].includes(type)) {
            return new Response(JSON.stringify({ error: "Invalid 'type'" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        const doc = await Report.create({
            userId: user.id,
            type,
            city: city || "",
            place: place || "",
            notes: notes || "",
            photoUrl: photoUrl || undefined,
            lat,
            lng,
        });

        return new Response(JSON.stringify({ ok: true, report: doc }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (e) {
        console.error("POST signals error:", e);
        return new Response(JSON.stringify({ error: "Failed to save signal" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
