import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { getUserFromAuthHeader } from "@/lib/auth";

// optional: npm i openai
// if you prefer no dependency, use fetch to https://api.openai.com/v1/chat/completions
import OpenAI from "openai";

// helper: choose the most relevant signal based on "constraints"
function pickSignal({ constraints = "", litterHotspots = [], noiseComplaints = [], pollutionNotes = [] }) {
    const all = [
        ...litterHotspots.map((s) => ({ ...s, type: "litter" })),
        ...noiseComplaints.map((s) => ({ ...s, type: "noise" })),
        ...pollutionNotes.map((s) => ({ ...s, type: "pollution" })),
    ];
    if (all.length === 0) return null;

    const c = (constraints || "").toLowerCase();

    // if constraints mentions a place or type, prefer that
    const byPlace = all.find((s) => s.place && c.includes(String(s.place).toLowerCase()));
    if (byPlace) return byPlace;

    const typeKeyword =
        c.includes("litter") ? "litter" :
            c.includes("noise") ? "noise" :
                c.includes("pollution") ? "pollution" :
                    null;
    if (typeKeyword) {
        const byType = all.find((s) => s.type === typeKeyword);
        if (byType) return byType;
    }

    // fallback: pick the first one
    return all[0];
}

export async function POST(req) {
    try {
        await connectDB();

        const user = getUserFromAuthHeader(req);
        if (!user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const {
            city,
            interests = [],
            timeAvailable,
            groupSize,
            gradeLevel,
            constraints,
            litterHotspots = [],
            noiseComplaints = [],
            pollutionNotes = [],
            allowGeneric,
        } = body || {};

        const hasSignals = litterHotspots.length || noiseComplaints.length || pollutionNotes.length;
        if (!hasSignals && !allowGeneric) {
            return NextResponse.json({ error: "No local data and generic ideas disabled" }, { status: 400 });
        }

        // pick the primary signal to anchor the projects
        const anchor = hasSignals ? pickSignal({ constraints, litterHotspots, noiseComplaints, pollutionNotes }) : null;

        // if OPENAI key present, use AI; else structured fallback
        const apiKey = process.env.OPENAI_API_KEY;
        if (apiKey) {
            const openai = new OpenAI({ apiKey });

            const sys = `You generate hyper-practical student micro-projects for community impact.
Return strict JSON with the schema:
{
  "projects": [
    {
      "title": string,
      "location_hint": string,
      "why_it_matters": string,
      "steps": string[],
      "materials": string[],
      "partners": string[],
      "impact": { "metric": string, "target": string },
      "risks_safety": string[],
      "pitch": string
    }
  ]
}
No prose. No markdown. Only JSON.`;

            const prefs = {
                city,
                interests,
                timeAvailable,
                groupSize,
                gradeLevel,
                constraints,
                anchorSignal: anchor, // {type, place, notes}
                allSignals: {
                    litterHotspots,
                    noiseComplaints,
                    pollutionNotes
                }
            };

            const userMsg =
                `Make 2-3 micro-projects tailored to these preferences and signals.
- Use the anchorSignal if present; otherwise sample from any provided signals.
- If multiple signals exist and "constraints" mentions a place/type, prioritize that.
- Respect timeAvailable and groupSize.
- Keep steps concrete and doable for a ${gradeLevel || "student"}.
- Avoid expensive supplies; use common items.
- Keep to the JSON schema.

Input:\n` + JSON.stringify(prefs);

            const completion = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                temperature: 0.3,
                messages: [
                    { role: "system", content: sys },
                    { role: "user", content: userMsg }
                ],
                response_format: { type: "json_object" }
            });

            let text = completion.choices?.[0]?.message?.content || "";
            // parse JSON safely
            let json;
            try {
                json = JSON.parse(text);
            } catch {
                // last resort: try to extract JSON block
                const m = text.match(/\{[\s\S]*\}$/);
                json = m ? JSON.parse(m[0]) : { projects: [] };
            }

            const projects = Array.isArray(json.projects) ? json.projects : [];
            return NextResponse.json({ projects }, { status: 200 });
        }

        // fallback (no OPENAI_API_KEY): simple deterministic generator that still uses inputs
        const loc = city || "your area";
        const interest = Array.isArray(interests) && interests[0] ? interests[0] : "local environment";
        const sigText = anchor ? `${anchor.type} at ${anchor.place || "unknown spot"}${anchor.notes ? " — " + anchor.notes : ""}` : "no specific signal";

        const projects = [
            {
                title: `Action Audit at ${loc}`,
                location_hint: loc,
                why_it_matters: anchor
                    ? `Addresses real community note: ${sigText}.`
                    : `Helps you gather proof and focus efforts in ${loc}.`,
                steps: [
                    `Pick the exact spot (${anchor?.place || "a known problem area"})`,
                    `Spend ${timeAvailable || "1 hour"} with ${groupSize || 2} people documenting issues`,
                    "Collect photos + quick counts (what/where/when)",
                    "Write a 1-page summary and propose one fix",
                    "Send it to an adult who can act (DPW/admin/PTA)"
                ],
                materials: ["Phone for photos", "Gloves/trash bags if cleanup", "Notebook/Doc"],
                partners: ["Friends/classmates", "School club", "Public Works/facilities"],
                impact: { metric: "Issues documented", target: "1 focused ask sent" },
                risks_safety: ["Stay visible", "Don’t touch sharps", "No confrontations"],
                pitch: "Short, proof-based fix request tied to what you actually saw."
            },
            {
                title: `${interest} Signal Map — ${loc}`,
                location_hint: loc,
                why_it_matters: `Turns scattered reports into a simple map people can act on.`,
                steps: [
                    `Post a one-pager asking peers for reports related to: ${anchor?.type || interest}`,
                    "Collect 3+ replies with photo + exact spot",
                    `Pin them on a simple map of ${loc}`,
                    `Send to an adult with one clear ask that fits constraint: ${constraints || "low cost / quick"}`
                ],
                materials: ["Canva/Slides", "Group chats", "Map screenshot"],
                partners: ["Student council / club", "Community center / PTA"],
                impact: { metric: "Reports collected", target: "3+ in one week" },
                risks_safety: ["No private info in posts", "Use public spaces only"],
                pitch: "Crowdsource evidence, then make an ask they can’t ignore."
            }
        ];

        return NextResponse.json({ projects }, { status: 200 });
    } catch (err) {
        console.error("GENERATE ERROR:", err);
        return NextResponse.json({ error: "Server error generating projects" }, { status: 500 });
    }
}
