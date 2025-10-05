// src/app/api/micro-projects/generate/route.js
import OpenAI from "openai";
import dbConnect from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";
import Report from "@/models/Report";

export const runtime = "nodejs";

export async function POST(req) {
    try {
        const user = getUserFromAuthHeader(req);
        if (!user?.id) {
            return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
        }

        const body = await req.json();
        const {
            // UI inputs
            city: cityInput = "",
            interests = [],
            timeAvailable = "1–2 hours",
            groupSize = 1,
            gradeLevel = "High school",
            constraints = "",
            // control flags
            useUserData = true,
            userDescription = "", // if user wants random-ish ideas, they can describe context here
        } = body || {};

        let city = cityInput;
        let litterHotspots = [];
        let noiseComplaints = [];
        let pollutionNotes = [];

        if (useUserData) {
            await dbConnect();
            const reports = await Report.find({ userId: user.id }).lean();
            litterHotspots = reports.filter(r => r.type === "litter")
                .map(r => ({ place: r.place, notes: r.notes, city: r.city, lat: r.lat, lng: r.lng }));
            noiseComplaints = reports.filter(r => r.type === "noise")
                .map(r => ({ place: r.place, notes: r.notes, city: r.city, lat: r.lat, lng: r.lng }));
            pollutionNotes = reports.filter(r => r.type === "pollution")
                .map(r => ({ place: r.place, notes: r.notes, city: r.city, lat: r.lat, lng: r.lng }));

            if (!city && reports.find(r => r.city)) {
                city = reports.find(r => r.city)?.city || "";
            }
        }

        // Guardrail: if using user data, require at least some signals; otherwise allow userDescription path
        const hasAnySignals = litterHotspots.length + noiseComplaints.length + pollutionNotes.length > 0;
        if (useUserData && !hasAnySignals && !userDescription) {
            
            return new Response(
                JSON.stringify({
                    error: "No community data found for this account. Add reports, or uncheck 'Use my data' and provide a description.",
                    projects: [],
                }),
                { status: 400 }
            );
        }

        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const system = `You are CivicAI, generating actionable micro-projects grounded in LOCAL SIGNALS when provided.
Rules:
- If 'user data' arrays are present, prioritize them. Do NOT invent places.
- Otherwise use the user's textual description only.
- Each project: title, why_it_matters, location_hint, steps (3–6), materials (short), partners (2–4), impact, risks_safety, pitch.
- Keep it doable this week (1–2 hours scope) for youth.`;

        const payload = {
            city,
            interests,
            timeAvailable,
            groupSize,
            gradeLevel,
            constraints,
            litterHotspots,
            noiseComplaints,
            pollutionNotes,
            userDescription,
            useUserData,
        };

        const prompt = `Generate 3–5 micro-projects.

If useUserData=true, use ONLY the provided arrays for locations/needs:
- Litter hotspots: ${JSON.stringify(litterHotspots)}
- Noise complaints: ${JSON.stringify(noiseComplaints)}
- Pollution notes: ${JSON.stringify(pollutionNotes)}

If useUserData=false, rely on the user's description:
"${userDescription || "None"}"

Context:
- City: ${city || "N/A"}
- Interests: ${interests.join(", ") || "general service"}
- Time available: ${timeAvailable}
- Group size: ${groupSize}
- Grade level: ${gradeLevel}
- Constraints: ${constraints || "none"}

Return valid JSON ONLY with:
{"projects":[{"title":"","why_it_matters":"","location_hint":"","steps":[],"materials":[],"partners":[],"impact":{"metric":"", "target":0},"risks_safety":[],"pitch":""}]}`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            temperature: 0.5,
            response_format: { type: "json_object" },
            messages: [
                { role: "system", content: system },
                { role: "user", content: JSON.stringify(payload) },
                { role: "user", content: prompt },
            ],
        });

        let json;
        try {
            json = JSON.parse(completion.choices?.[0]?.message?.content || "{}");
        } catch {
            json = { projects: [] };
        }

        return new Response(JSON.stringify(json), {
            headers: { "Content-Type": "application/json" },
            status: 200,
        });
    } catch (err) {
        console.error("generate error:", err);
        return new Response(JSON.stringify({ error: "Failed to generate projects" }), { status: 500 });
    }
}
